/* ============================================================
   DULCÉNIA · VISITAS, EVENTOS E RESPOSTAS
   ------------------------------------------------------------
   Guarda apenas dados simples no Supabase:
   - quem entrou (nome escrito na abertura);
   - visitas, tentativas do código, carta e áudio;
   - respostas escritas ou em áudio.

   As tabelas não têm leitura pública. Só a página admin.html,
   com a palavra-passe certa, consegue ver os dados.
   ============================================================ */

(() => {
  const cfg = window.DULCENIA_CONFIG || {};
  const url = String(cfg.SUPABASE_URL || "").replace(/\/+$/, "");
  const key = String(cfg.SUPABASE_ANON_KEY || "");
  const ready = Boolean(url && key);
  const STORE = "dulcenia_visitor_v1";
  const visitor = { id: "", name: "", role: "guest" };

  function loadVisitor() {
    try {
      const raw = localStorage.getItem(STORE);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved && typeof saved === "object") {
        visitor.id = String(saved.id || "");
        visitor.name = String(saved.name || "");
        visitor.role = saved.role === "dulcenia" ? "dulcenia" : "guest";
      }
    } catch {
      /* Sem localStorage: segue como visitante novo. */
    }
  }

  function saveVisitor() {
    try {
      localStorage.setItem(STORE, JSON.stringify(visitor));
    } catch {
      /* Modo privado: a visita continua, só não fica guardada. */
    }
  }

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  function roleFor(name) {
    const clean = normalize(name);
    return clean === "dulcenia" || clean === "dona dulcenia" ? "dulcenia" : "guest";
  }

  function newId() {
    if (window.crypto?.randomUUID) return crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
      const value = (Math.random() * 16) | 0;
      const digit = char === "x" ? value : (value & 0x3) | 0x8;
      return digit.toString(16);
    });
  }

  async function rpc(name, args) {
    if (!ready) return null;
    try {
      const res = await fetch(`${url}/rest/v1/rpc/${name}`, {
        method: "POST",
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(args || {})
      });
      if (!res.ok) return null;
      const text = await res.text();
      return text ? JSON.parse(text) : null;
    } catch {
      return null;
    }
  }

  async function identify(rawName) {
    const name = String(rawName || "").trim().replace(/\s+/g, " ").slice(0, 60);
    if (name.length < 2) return false;

    const samePerson = visitor.id && normalize(name) === normalize(visitor.name);
    if (!samePerson) {
      visitor.id = newId();
      visitor.role = roleFor(name);
    }
    visitor.name = name;
    visitor.role = roleFor(name);
    saveVisitor();
    await rpc("register_visitor", {
      p_id: visitor.id,
      p_name: visitor.name,
      p_role: visitor.role
    });
    return true;
  }

  function track(type, detail) {
    if (!ready || !visitor.id) return;
    rpc("log_event", {
      p_visitor_id: visitor.id,
      p_name: visitor.name,
      p_type: type,
      p_detail: detail || {}
    });
  }

  function audioExtension(mime) {
    const value = String(mime || "").toLowerCase();
    if (value.includes("mp4") || value.includes("m4a")) return "mp4";
    if (value.includes("ogg")) return "ogg";
    if (value.includes("mpeg") || value.includes("mp3")) return "mp3";
    if (value.includes("wav")) return "wav";
    if (value.includes("aac")) return "aac";
    if (value.includes("opus")) return "opus";
    return "webm";
  }

  async function uploadAudio(blob) {
    if (!ready || !visitor.id) throw new Error("Sem ligação ao servidor.");
    const contentType = String(blob.type || "audio/webm").split(";")[0].trim() || "audio/webm";
    const path = `${visitor.id}/${newId()}.${audioExtension(contentType)}`;
    const res = await fetch(`${url}/storage/v1/object/respostas/${path}`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": contentType,
        "x-upsert": "false"
      },
      body: blob
    });
    if (!res.ok) throw new Error("Não foi possível enviar o áudio.");
    return path;
  }

  async function submitReply({ message, audioPath }) {
    if (!visitor.id) throw new Error("Falta identificar quem responde.");
    const result = await rpc("submit_reply", {
      p_visitor_id: visitor.id,
      p_name: visitor.name,
      p_message: String(message || "").slice(0, 3000),
      p_audio_path: audioPath || null
    });
    if (!result) throw new Error("Não foi possível guardar a resposta.");
    return result;
  }

  loadVisitor();

  window.DULCENIA_TRACK = {
    ready,
    visitor,
    identify,
    track,
    uploadAudio,
    submitReply,
    normalize
  };
})();
