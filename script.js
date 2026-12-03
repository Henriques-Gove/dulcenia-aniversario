/* ============================================================
   DULCÉNIA · EXPERIÊNCIA
   Sem dependências. Tudo o que é texto vive em content.js.
   ============================================================ */

(() => {
  "use strict";

  /* ---------------- Utilitários ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const CFG = window.DULCENIA_CONFIG || {};
  const C = window.DULCENIA_CONTENT || {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));

  const safeUrl = (value) => {
    const url = String(value || "").trim();
    return /^(https:\/\/|http:\/\/|assets\/|data:image\/)/i.test(url) ? url : "";
  };

  let toastTimer = 0;
  function toast(message, ms = 3800) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), ms);
  }

  /* ---------------- Supabase (REST público) ---------------- */
  const SB = {
    url: String(CFG.SUPABASE_URL || "").replace(/\/+$/, ""),
    key: String(CFG.SUPABASE_ANON_KEY || ""),
    get ready() {
      return this.url.startsWith("https://") && this.key.length > 20 && !this.key.includes("COLOCA_AQUI");
    },
    async rows(table, query) {
      if (!this.ready) return null;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 9000);
      try {
        const res = await fetch(`${this.url}/rest/v1/${table}?${query}`, {
          headers: { apikey: this.key, Authorization: `Bearer ${this.key}` },
          signal: controller.signal
        });
        if (!res.ok) throw new Error(`${table}: ${res.status}`);
        const data = await res.json();
        return Array.isArray(data) ? data : null;
      } catch (error) {
        console.warn("[supabase]", error);
        return null;
      } finally {
        clearTimeout(timer);
      }
    }
  };

  /* ---------------- Fogo de artifício + confetti ---------------- */
  const FX = (() => {
    const canvas = $("#fx");
    const ctx = canvas ? canvas.getContext("2d") : null;
    const parts = [];
    let cw = 0;
    let ch = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;

    const goldMode = () => document.body.classList.contains("gold");

    function palette() {
      return goldMode()
        ? ["#0b7f9c", "#0e8fa8", "#08627a", "#3fbcd6", "#147d97"]
        : ["#5ad7ee", "#b7f3ff", "#7fd6e8", "#ffffff", "#1f9fbe"];
    }

    function resize() {
      if (!canvas || !ctx) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = window.innerWidth;
      ch = window.innerHeight;
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function start() {
      if (!ctx || raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function burst(x, y, count = 70, power = 4.5) {
      if (!ctx) return;
      const colors = palette();
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() ** 1.6 * power + 0.6;
        parts.push({
          confetti: false,
          x, y, px: x, py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4,
          life: 0,
          max: 70 + Math.random() * 60,
          color: colors[(Math.random() * colors.length) | 0],
          size: 1.1 + Math.random() * 1.6
        });
      }
      start();
    }

    /* Fonte contínua: jato que sobe e cai como uma cascata de luz. */
    function fountain(x, y, count = 6, power = 7.4) {
      if (!ctx) return;
      const colors = palette();
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.9;
        const speed = power * (0.55 + Math.random() * 0.75);
        parts.push({
          confetti: false,
          x: x + (Math.random() - 0.5) * 5,
          y, px: x, py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          g: 0.13,
          life: 0,
          max: 60 + Math.random() * 55,
          color: colors[(Math.random() * colors.length) | 0],
          size: 1 + Math.random() * 1.8
        });
      }
      start();
    }

    function confetti(count = 140) {
      if (!ctx) return;
      const colors = ["#5ad7ee", "#7fd6e8", "#eaf9fd", "#1f9fbe", "#a8ecf7", "#ffffff"];
      for (let i = 0; i < count; i++) {
        parts.push({
          confetti: true,
          x: Math.random() * cw,
          y: -20 - Math.random() * ch * 0.35,
          vx: (Math.random() - 0.5) * 1.2,
          vy: 1.4 + Math.random() * 2.4,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.2,
          life: 0,
          max: 260 + Math.random() * 160,
          color: colors[(Math.random() * colors.length) | 0],
          w: 4 + Math.random() * 5,
          h: 8 + Math.random() * 8
        });
      }
      start();
    }

    function frame(ts) {
      const dt = Math.min(2.5, (ts - last) / 16.67);
      last = ts;
      ctx.clearRect(0, 0, cw, ch);

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life += dt;

        if (p.confetti) {
          p.vy += 0.045 * dt;
          p.vx += Math.sin((p.life + p.x) * 0.05) * 0.02 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rot += p.vr * dt;
          if (p.y > ch + 40 || p.life > p.max) { parts.splice(i, 1); continue; }
          ctx.save();
          ctx.globalAlpha = Math.max(0, 1 - p.life / p.max);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
          continue;
        }

        p.vy += (p.g || 0.06) * dt;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.px = p.x;
        p.py = p.y;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const fade = 1 - p.life / p.max;
        if (fade <= 0) { parts.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(0, fade);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (parts.length) {
        raf = requestAnimationFrame(frame);
      } else {
        raf = 0;
        ctx.clearRect(0, 0, cw, ch);
      }
    }

    function celebrate() {
      if (reduceMotion || !ctx) return;
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          burst(
            window.innerWidth * (0.15 + Math.random() * 0.7),
            window.innerHeight * (0.16 + Math.random() * 0.42),
            60,
            4.2
          );
        }, i * 260);
      }
      setTimeout(() => burst(window.innerWidth * 0.5, window.innerHeight * 0.3, 90, 5.4), 520);
    }

    resize();
    window.addEventListener("resize", resize);

    return { celebrate, confetti, burst, fountain };
  })();

  /* ---------------- Revelação ao scroll ---------------- */
  let revealObserver = null;

  function observeReveals(root = document) {
    const targets = $$("[data-reveal]:not(.in)", root);
    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("in"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    }
    targets.forEach((el, i) => {
      el.style.setProperty("--i", String(i % 6));
      revealObserver.observe(el);
    });
  }

  /* ---------------- Textos fixos ---------------- */
  function paintText() {
    if (C.intro) {
      const t = $("#introText");
      const s = $("#introSign");
      if (t) t.textContent = C.intro.text || "";
      if (s) s.textContent = C.intro.sign || "";
    }
    const author = $("#footAuthor");
    if (author && C.author) author.textContent = C.author;
    if (C.finale) {
      const title = $("#finalTitle");
      const text = $("#finalText");
      if (title) title.textContent = C.finale.title || "";
      if (text) text.textContent = C.finale.text || "";
      const thanksTitle = $("#thanksTitle");
      const thanksText = $("#thanksText");
      const thanksSign = $("#thanksSign");
      if (thanksTitle) thanksTitle.textContent = C.finale.thanksTitle || "";
      if (thanksText) thanksText.textContent = C.finale.thanks || "";
      if (thanksSign) thanksSign.textContent = C.finale.thanksSign || "";
    }
    const name = C.name;
    if (name) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", `Uma celebração para ${name} — memórias, cartas, música e luz.`);
    }
  }

  /* ---------------- Linha do tempo ---------------- */
  function renderTimeline() {
    const host = $("#timeline");
    if (!host) return;
    const items = C.timeline || [];
    if (!items.length) {
      host.innerHTML = '<li class="empty">Os capítulos aparecem aqui.</li>';
      return;
    }
    host.innerHTML = items.map((item) => `
      <li class="tl-item" data-reveal>
        <div class="tl-card">
          <span class="tl-when">${esc(item.when)}</span>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.text)}</p>
        </div>
      </li>`).join("");
    observeReveals(host);
  }

  /* ---------------- Transferências ---------------- */
  function fileNameFromUrl(url, fallback = "dulcenia") {
    try {
      const clean = decodeURIComponent(String(url).split("?")[0].split("#")[0]);
      const name = clean.split("/").pop() || fallback;
      return name.replace(/[\\/:*?"<>|]+/g, "-");
    } catch {
      return fallback;
    }
  }

  function forceDownload(href) {
    const a = document.createElement("a");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function downloadFile(url, filename) {
    const safeName = fileNameFromUrl(url, filename || "dulcenia");
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error(String(res.status));
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objectUrl;
      a.download = safeName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 5000);
    } catch {
      /* Se o browser bloquear a transferência direta, abre o ficheiro. */
      forceDownload(url);
    }
  }

  /* ---------------- Galeria + lightbox ---------------- */
  const photos = [];
  let lightboxIndex = 0;

  async function fileExists(url) {
    try {
      const res = await fetch(url, { method: "HEAD", cache: "force-cache" });
      return res.ok;
    } catch {
      return false;
    }
  }

  function galleryCard(photo, index) {
    const position = photo.position ? ` style="object-position:${esc(photo.position)}"` : "";
    return `
      <figure tabindex="0" role="button" aria-label="Abrir fotografia ${index + 1}" data-photo="${index}" data-reveal>
        <img src="${esc(photo.src)}" alt="${esc(photo.caption || "Fotografia")}" loading="lazy" decoding="async"${position}>
        ${photo.caption ? `<figcaption>${esc(photo.caption)}</figcaption>` : ""}
      </figure>`;
  }

  async function initGallery() {
    const host = $("#gallery");
    if (!host) return;

    const groups = Array.isArray(C.photoGroups) ? C.photoGroups : [];
    photos.length = 0;
    const sections = [];

    for (const group of groups) {
      const regular = (group.photos || []).filter((photo) => photo && photo.src);
      const probe = (group.probe || []).filter((photo) => photo && photo.src);
      let extras = [];
      if (probe.length) {
        const checks = await Promise.all(
          probe.map(async (photo) => ({ photo, ok: await fileExists(photo.src) }))
        );
        extras = checks.filter((item) => item.ok).map((item) => item.photo);
      }

      const seen = new Set();
      const list = [...regular, ...extras]
        /* A fotografia 02 tem pouca qualidade: fica escondida. */
        .filter((photo) => !/\/02\.(jpe?g|png|webp)$/i.test(photo.src))
        .filter((photo) => {
          if (seen.has(photo.src)) return false;
          seen.add(photo.src);
          return true;
        });

      if (!list.length) continue;
      const start = photos.length;
      photos.push(...list);
      const cards = list.map((photo, i) => galleryCard(photo, start + i)).join("");
      sections.push(`
        <section class="gallery-block" aria-labelledby="gallery-${esc(group.id || start)}">
          <div class="gallery-head">
            <p class="eyebrow">${esc(group.eyebrow || "MEMÓRIAS")}</p>
            <h3 id="gallery-${esc(group.id || start)}">${esc(group.title || "Momentos")}</h3>
            ${group.subtitle ? `<p>${esc(group.subtitle)}</p>` : ""}
          </div>
          <div class="gallery">${cards}</div>
        </section>`);
    }

    if (!sections.length) {
      host.innerHTML = '<p class="empty">As fotografias aparecem aqui assim que forem carregadas.</p>';
      return;
    }

    host.innerHTML = sections.join("");
    observeReveals(host);
  }

  function openLightbox(index) {
    const dialog = $("#lightbox");
    if (!dialog || !photos.length) return;
    lightboxIndex = (index + photos.length) % photos.length;
    const photo = photos[lightboxIndex];
    const img = $("#lbImg");
    const cap = $("#lbCap");
    const count = $("#lbCount");
    const download = $("#lbDownload");
    if (img) {
      img.src = photo.src;
      img.alt = photo.caption || "Fotografia";
      img.style.objectPosition = photo.position || "";
    }
    if (cap) cap.textContent = photo.caption || "";
    if (count) count.textContent = `${lightboxIndex + 1} / ${photos.length}`;
    if (download) {
      download.dataset.url = photo.src;
      download.setAttribute("aria-label", "Baixar esta fotografia");
    }
    if (!dialog.open) dialog.showModal();
  }

  /* ---------------- Vídeos ---------------- */
  async function initVideos() {
    const host = $("#videos");
    if (!host) return;

    let items = Array.isArray(C.videoList)
      ? C.videoList.filter((item) => item && safeUrl(item.url))
      : [];

    /* Compatibilidade: se não houver lista local, tenta a tabela media. */
    if (!items.length) {
      const rows = await SB.rows(
        "media",
        "select=title,author,url,poster_url&kind=eq.video&is_public=eq.true&order=sort_order.asc,created_at.asc"
      );
      items = (rows || [])
        .map((row) => ({
          title: row.title || "Homenagem",
          author: row.author || "",
          url: safeUrl(row.url),
          poster: safeUrl(row.poster_url) || "assets/video-poster.svg"
        }))
        .filter((item) => item.url);
    }

    if (!items.length) {
      host.innerHTML = `<p class="empty">${SB.ready
        ? "Ainda não há homenagens em vídeo carregadas."
        : "Configura o Supabase em <b>config.js</b> para carregar as homenagens em vídeo."}</p>`;
      return;
    }

    host.innerHTML = items.map((item) => `
      <article class="card video-card" data-reveal>
        <div class="media">
          <img src="${esc(item.poster || "assets/video-poster.svg")}" alt="" loading="lazy"
               ${item.posterPosition ? `style="object-position:${esc(item.posterPosition)}"` : ""}
               onerror="this.onerror=null;this.src='assets/video-poster.svg'">
          <button class="play" type="button"
                  data-video="${esc(item.url)}"
                  data-title="${esc(item.title)}"
                  data-trim="${esc(String(Number(item.trimStart) || 0))}"
                  aria-label="Ver vídeo: ${esc(item.title)}"><span>▶</span></button>
        </div>
        <h3>${esc(item.title)}</h3>
        ${item.author ? `<p>${esc(item.author)}</p>` : ""}
      </article>`).join("");

    observeReveals(host);
  }

  /* Abre o vídeo, começa no ponto certo e mantém a reprodução até ao fim. */
  let currentVideoUrl = "";
  let lastPlayerTouch = 0;
  let videoResumeTimer = 0;
  let fsResumeUntil = 0;

  function openVideo(button) {
    const player = $("#videoPlayer");
    const dialog = $("#videoDialog");
    if (!player || !dialog || !button) return;

    if (music && !music.paused) {
      resumeMusicAfterVideo = true;
      music.pause();
    }

    const url = button.dataset.video;
    const trim = Math.max(0, Number(button.dataset.trim) || 0);
    currentVideoUrl = url;
    clearTimeout(videoResumeTimer);

    player.pause();
    player.removeAttribute("src");
    player.load();
    player.preload = "auto";
    player.playsInline = true;
    player.src = url;

    const title = $("#videoTitle");
    if (title) title.textContent = button.dataset.title || "";

    if (!dialog.open) dialog.showModal();
    const download = $("#videoDownload");

    const begin = () => {
      if (trim > 0 && Number.isFinite(player.duration) && player.duration > trim) {
        try { player.currentTime = trim; } catch { /* ignorar */ }
      }
      player.play().catch(() => {});
    };

    if (player.readyState >= 1) begin();
    else player.addEventListener("loadedmetadata", begin, { once: true });
  }

  /* O botão nativo de ecrã inteiro pausa o vídeo em alguns telemóveis.
     Usamos um botão próprio e, quando o ecrã inteiro abre, retomamos. */
  function videoFullscreenLabel() {
    const button = $("#videoFullscreen");
    if (!button) return;
    const dialog = $("#videoDialog");
    const active = document.fullscreenElement ||
      $("#videoPlayer")?.webkitDisplayingFullscreen ||
      dialog?.classList.contains("cinema");
    button.textContent = active ? "Sair do ecrã inteiro" : "Ecrã inteiro";
  }

  function enterVideoCinema() {
    const dialog = $("#videoDialog");
    if (!dialog) return;
    dialog.classList.add("cinema");
    videoFullscreenLabel();
    const player = $("#videoPlayer");
    if (player && player.paused && !player.ended) player.play().catch(() => {});
  }

  let fullscreenFallbackTimer = 0;

  function toggleVideoFullscreen() {
    const player = $("#videoPlayer");
    const dialog = $("#videoDialog");
    if (!player || !dialog) return;

    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
      return;
    }
    if (dialog.classList.contains("cinema")) {
      clearTimeout(fullscreenFallbackTimer);
      dialog.classList.remove("cinema");
      videoFullscreenLabel();
      return;
    }

    /* iPhone/iPad: o vídeo usa o controlo nativo do sistema. */
    if (typeof player.webkitEnterFullscreen === "function" && !player.requestFullscreen) {
      player.webkitEnterFullscreen();
      return;
    }

    const request = player.requestFullscreen?.() || player.webkitRequestFullscreen?.();
    if (!request) {
      enterVideoCinema();
      return;
    }
    if (request.catch) request.catch(() => enterVideoCinema());
    clearTimeout(fullscreenFallbackTimer);
    fullscreenFallbackTimer = setTimeout(() => {
      if (!document.fullscreenElement) enterVideoCinema();
    }, 700);
  }

  function resumeAfterFullscreen() {
    fsResumeUntil = Date.now() + 2500;
    const dialog = $("#videoDialog");
    if (document.fullscreenElement) dialog?.classList.remove("cinema");
    videoFullscreenLabel();
    const player = $("#videoPlayer");
    if (!dialog?.open || !player || player.ended) return;
    setTimeout(() => {
      if (dialog.open && player.paused && !player.ended) player.play().catch(() => {});
    }, 140);
  }

  /* ---------------- Cartas ---------------- */
  let letterData = [];

  async function initLetters() {
    const host = $("#letters");
    if (!host) return;

    const rows = await SB.rows(
      "letters",
      "select=id,title,author,body&is_public=eq.true&order=sort_order.asc,created_at.asc"
    );
    const localLetters = C.letters || [];
    letterData = rows && rows.length
      ? [...rows, ...localLetters.filter((local) =>
          !rows.some((row) => String(row.title || "").trim() === String(local.title || "").trim())
        )]
      : localLetters;

    if (!letterData.length) {
      host.innerHTML = '<p class="empty">As cartas aparecem aqui assim que forem carregadas.</p>';
      return;
    }

    host.innerHTML = letterData.map((letter, i) => `
      <article class="card" data-reveal>
        ${letter.thumb
          ? `<div class="media letter-media">
               <img src="${esc(letter.thumb)}" alt="${esc(letter.title || "Carta")}" loading="lazy"
                    ${letter.thumbPosition ? `style="object-position:${esc(letter.thumbPosition)}"` : ""}
                    onerror="this.style.display='none'">
             </div>`
          : `<div class="envelope" aria-hidden="true">✉</div>`}
        <h3>${esc(letter.title)}</h3>
        ${letter.author ? `<p>De: ${esc(letter.author)}</p>` : ""}
        <button class="btn btn-ghost" type="button" data-letter="${i}">Abrir carta</button>
      </article>`).join("");

    observeReveals(host);
  }

  function openLetter(index) {
    const letter = letterData[index];
    const dialog = $("#letterDialog");
    if (!letter || !dialog) return;
    $("#letterFrom").textContent = letter.author ? `DE ${String(letter.author).toUpperCase()}` : "";
    $("#letterTitle").textContent = letter.title || "";
    const body = $("#letterBody");
    if (body) {
      body.textContent = letter.body || "";
      const image = safeUrl(letter.image);
      if (image) {
        const img = document.createElement("img");
        img.className = "letter-image";
        img.src = image;
        img.alt = letter.title || "Carta";
        img.loading = "lazy";
        body.prepend(img);
      }
    }
    dialog.showModal();
  }

  /* ---------------- Versículos ---------------- */
  const verses = C.verses || [];
  let verseIndex = 0;
  let verseTimer = 0;

  function buildVerseDots() {
    const dots = $("#verseDots");
    if (!dots) return;
    dots.innerHTML = verses
      .map((_, i) => `<button type="button" role="tab" aria-selected="false" aria-label="Versículo ${i + 1}"></button>`)
      .join("");
  }

  function showVerse(index) {
    if (!verses.length) return;
    verseIndex = (index + verses.length) % verses.length;
    const stage = $("#verseStage");
    const text = $("#verseText");
    const ref = $("#verseRef");
    if (!stage || !text || !ref) return;

    text.textContent = verses[verseIndex].text;
    ref.textContent = verses[verseIndex].ref;

    stage.classList.remove("swap");
    void stage.offsetWidth;
    stage.classList.add("swap");

    $$("#verseDots button").forEach((dot, i) => {
      dot.classList.toggle("on", i === verseIndex);
      dot.setAttribute("aria-selected", String(i === verseIndex));
    });
  }

  function startVerses() {
    clearInterval(verseTimer);
    if (verses.length < 2 || reduceMotion) return;
    verseTimer = setInterval(() => showVerse(verseIndex + 1), 8000);
  }

  /* ---------------- Quiz ---------------- */
  const quizBank = (C.quiz && C.quiz.questions) || [];
  const quizResult = (C.quiz && C.quiz.result) || {};
  const perGame = Math.max(
    1,
    Math.min(Number(C.quiz && C.quiz.perGame) || 12, quizBank.length || 12)
  );
  let quizSet = [];
  let qIndex = 0;
  let qScore = 0;
  let qLocked = false;
  let qAdvanceTimer = 0;

  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pickQuizSet() {
    quizSet = shuffle(quizBank).slice(0, perGame);
  }

  function renderQuiz() {
    const question = quizSet[qIndex];
    if (!question) return;
    const total = quizSet.length;

    clearTimeout(qAdvanceTimer);
    $("#qCount").textContent = `Pergunta ${qIndex + 1} de ${total}`;
    $("#qScore").textContent = `${qScore} ${qScore === 1 ? "acerto" : "acertos"}`;
    $("#qBar").style.width = `${((qIndex + 1) / total) * 100}%`;
    $("#qText").textContent = question.q;
    $("#qFeedback").textContent = "";
    $("#qOptions").innerHTML = question.options
      .map((option, i) => `<button class="opt" type="button" data-opt="${i}">${esc(option)}</button>`)
      .join("");
    qLocked = false;
  }

  function answerQuiz(choice) {
    if (qLocked) return;
    const question = quizSet[qIndex];
    if (!question) return;
    qLocked = true;

    const correct = choice === question.answer;
    $$("#qOptions .opt").forEach((button, i) => {
      button.disabled = true;
      if (i === question.answer) button.classList.add("correct");
      else if (i === choice) button.classList.add("wrong");
    });

    if (correct) qScore++;
    $("#qScore").textContent = `${qScore} ${qScore === 1 ? "acerto" : "acertos"}`;
    const right = question.options[question.answer];
    $("#qFeedback").textContent = correct
      ? `Certo! ${question.note || ""}`.trim()
      : `A resposta certa era: ${right}. ${question.note || ""}`.trim();

    /* Avança sozinho depois de mostrar se está certo ou errado. */
    clearTimeout(qAdvanceTimer);
    qAdvanceTimer = setTimeout(() => {
      if (qIndex < quizSet.length - 1) {
        qIndex++;
        renderQuiz();
      } else {
        finishQuiz();
      }
    }, 2200);
  }

  function finishQuiz() {
    const total = quizSet.length;
    const card = $("#quizCard");
    const box = $("#quizResult");
    if (card) card.hidden = true;
    if (!box) return;

    const ratio = total ? qScore / total : 0;
    const won = ratio >= 0.9;
    const lost = ratio < 0.5;

    box.hidden = false;
    box.classList.toggle("win", won);
    $("#qResultTitle").textContent = won
      ? "Parabéns pela Vitória ✦"
      : lost
        ? "Perdeu"
        : "Impressionante ✦";

    const score = $("#qResultScore");
    if (score) score.textContent = `Acertaste ${qScore} de ${total}${qScore === 1 ? " pergunta" : " perguntas"}.`;
    $("#qResultText").textContent = won
      ? quizResult.win || quizResult.great || ""
      : lost
        ? quizResult.low || ""
        : quizResult.good || "";

    if (won) {
      FX.celebrate();
      FX.confetti(180);
      setTimeout(() => FX.confetti(120), 900);
      setTimeout(() => FX.celebrate(), 1400);
    }

    box.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  }

  function restartQuiz() {
    pickQuizSet();
    qIndex = 0;
    qScore = 0;
    qLocked = false;
    clearTimeout(qAdvanceTimer);
    const card = $("#quizCard");
    const box = $("#quizResult");
    if (box) {
      box.hidden = true;
      box.classList.remove("win");
    }
    if (card) card.hidden = false;
    renderQuiz();
    card?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  }

  /* ---------------- Árvore dos desejos ---------------- */
  /* Posições das folhas, em percentagem da árvore (x%, y%).
     Espalhadas pela copa para não ficarem todas juntas. */
  const LEAF_POSITIONS = [
    [50, 8], [32, 14], [68, 15], [15, 22], [40, 22], [62, 24], [80, 26],
    [24, 32], [48, 33], [72, 35], [18, 42], [36, 43], [60, 44], [82, 42],
    [50, 51]
  ];
  const openedWishes = new Set();

  /* Luzes e estrelas coloridas espalhadas pela copa. */
  function buildTreeLights() {
    const host = $("#treeLights");
    if (!host || host.childElementCount) return;

    const colors = ["#ffe6a0", "#ffb7d5", "#9ef0ff", "#c9b8ff", "#b9f0d8", "#fff3c4"];
    const frag = document.createDocumentFragment();

    for (let i = 0; i < 42; i++) {
      /* Distribuição elíptica suave dentro da copa. */
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.sqrt(Math.random());
      const x = 50 + Math.cos(angle) * radius * 41;
      const y = 30 + Math.sin(angle) * radius * 25;
      if (x < 5 || x > 95 || y < 3 || y > 56) continue;

      const light = document.createElement("i");
      light.className = "tree-light";
      const size = (2.4 + Math.random() * 3.2).toFixed(2);
      light.style.cssText =
        `left:${x.toFixed(2)}%;top:${y.toFixed(2)}%;` +
        `--s:${size}px;--c:${colors[(Math.random() * colors.length) | 0]};` +
        `--d:${(Math.random() * 5).toFixed(2)}s;--dur:${(2.2 + Math.random() * 3.4).toFixed(2)}s`;
      frag.appendChild(light);
    }

    for (let i = 0; i < 11; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.sqrt(Math.random());
      const x = 50 + Math.cos(angle) * radius * 38;
      const y = 28 + Math.sin(angle) * radius * 22;
      if (x < 6 || x > 94 || y < 4 || y > 53) continue;

      const star = document.createElement("b");
      star.className = "tree-spark";
      star.textContent = Math.random() < 0.5 ? "✦" : "✧";
      const size = (9 + Math.random() * 8).toFixed(0);
      star.style.cssText =
        `left:${x.toFixed(2)}%;top:${y.toFixed(2)}%;` +
        `--s:${size}px;--c:${colors[(Math.random() * colors.length) | 0]};` +
        `--r:${(Math.random() * 40 - 20).toFixed(0)}deg;` +
        `--d:${(Math.random() * 6).toFixed(2)}s;--dur:${(3 + Math.random() * 4).toFixed(2)}s`;
      frag.appendChild(star);
    }

    host.appendChild(frag);
  }

  function buildTree() {
    const group = $("#leaves");
    if (!group) return;
    const wishes = C.wishes || [];
    group.innerHTML = "";

    wishes.forEach((wish, i) => {
      const [x, y] = LEAF_POSITIONS[i % LEAF_POSITIONS.length];
      const leaf = document.createElement("button");
      leaf.type = "button";
      leaf.className = "leaf-btn";
      leaf.dataset.leaf = String(i);
      leaf.style.left = `${x}%`;
      leaf.style.top = `${y}%`;
      leaf.style.setProperty("--wish", wish.color || "#bfeef8");
      leaf.style.setProperty("--wish-ink", wish.ink || "#08222c");
      leaf.style.setProperty("--d", `${(i * 0.37).toFixed(2)}s`);
      leaf.textContent = String(i + 1).padStart(2, "0");
      leaf.setAttribute("aria-label", `Desejo ${i + 1}: ${wish.title}`);
      group.appendChild(leaf);
    });
  }

  function openWish(index) {
    const wishes = C.wishes || [];
    const wish = wishes[index];
    if (!wish) return;

    openedWishes.add(index);
    const leaf = $(`.leaf-btn[data-leaf="${index}"]`);
    if (leaf) leaf.classList.add("opened");

    const panel = $("#wishPanel");
    if (panel) {
      panel.classList.add("has-wish");
      panel.style.setProperty("--wish", wish.color || "#bfeef8");
      panel.style.setProperty("--wish-ink", wish.ink || "#08222c");
    }

    const hint = $("#wishHint");
    const body = $("#wishBody");
    if (hint) hint.hidden = true;
    if (body) {
      body.hidden = false;
      body.style.animation = "none";
      void body.offsetWidth;
      body.style.animation = "";
    }

    $("#wishTitle").textContent = wish.title;
    $("#wishText").textContent = wish.text;

    const count = $("#wishCount");
    if (count) {
      count.textContent = openedWishes.size === wishes.length
        ? "Todas as folhas reveladas ✦"
        : "Cada folha guarda uma palavra.";
    }

    /* Leva logo a mensagem ao ecrã, sem precisares de deslizar. */
    if (panel) {
      requestAnimationFrame(() => {
        const rect = panel.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        if (rect.top < 72 || rect.bottom > vh - 16) {
          panel.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        }
      });
    }
  }

  /* ---------------- Carta reservada ---------------- */
  const CODE_SALT = "-DULCENIA";

  /* Alguns códigos são curtos (ex.: Dull03). O servidor exige 8+
     caracteres, por isso acrescentamos sempre o mesmo sufixo.
     O SQL em supabase/ usa exatamente a mesma regra. */
  function normalizeSecretCode(raw) {
    let code = String(raw || "").trim().toUpperCase();
    if (!code) return "";
    if (code.length < 8) code += CODE_SALT;
    return code;
  }

  function playSecretSuspense() {
    const box = $("#secretSuspense");
    if (!box) return Promise.resolve();
    const emoji = $("#ssEmoji");
    const text = $("#ssText");
    const steps = [
      ["🔐", "A decifrar a tua mensagem…"],
      ["✨", "Quase lá…"],
      ["🎉", "Mensagem revelada!"]
    ];

    if (text) text.textContent = steps[0][1];
    if (emoji) emoji.textContent = steps[0][0];
    box.hidden = false;
    void box.offsetWidth;
    box.classList.add("is-live");

    const ctx = ensureAudio();
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
    chime(ctx, [523.25, 659.25, 783.99], 0.05);

    return new Promise((resolve) => {
      steps.forEach(([icon, label], i) => {
        setTimeout(() => {
          if (emoji) emoji.textContent = icon;
          if (text) {
            text.textContent = label;
            text.classList.remove("swap");
            void text.offsetWidth;
            text.classList.add("swap");
          }
          if (i === steps.length - 1) {
            FX.celebrate();
            FX.confetti(170);
            chime(ctx, [659.25, 783.99, 1046.5], 0.06);
          }
        }, i * 780);
      });
      setTimeout(() => {
        box.classList.add("is-done");
        setTimeout(() => {
          box.hidden = true;
          box.classList.remove("is-live", "is-done");
          resolve();
        }, 560);
      }, 2750);
    });
  }

  /* A carta reservada é uma imagem manuscrita guardada cifrada.
     A chave (AES-GCM) só é devolvida pela Edge Function depois de um
     código válido, por isso a imagem nunca fica legível no repositório. */
  function base64UrlToBytes(value) {
    const text = String(value || "").replace(/-/g, "+").replace(/_/g, "/");
    const padded = text + "=".repeat((4 - (text.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  async function decryptSecretLetter(token) {
    if (!window.crypto?.subtle) throw new Error("Este navegador não consegue revelar a imagem.");
    const key = await crypto.subtle.importKey(
      "raw",
      base64UrlToBytes(token),
      { name: "AES-GCM" },
      false,
      ["decrypt"]
    );
    const res = await fetch("assets/carta-reservada.enc", { cache: "no-store" });
    if (!res.ok) throw new Error("Imagem indisponível.");
    const packed = new Uint8Array(await res.arrayBuffer());
    if (packed.length < 29) throw new Error("Imagem inválida.");
    const iv = packed.slice(0, 12);
    const data = packed.slice(12);
    return crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);
  }

  const trackEvent = (type, detail) => window.DULCENIA_TRACK?.track?.(type, detail);

  /* O áudio da mensagem também só é revelado depois do código válido:
     o URL viaja na segunda linha do body, nunca no repositório. */
  function buildSecretAudio(url, title) {
    const src = safeUrl(url);
    if (!src) return null;
    const wrap = document.createElement("div");
    wrap.className = "secret-audio";
    const label = document.createElement("p");
    label.className = "secret-audio-label";
    label.textContent = "Ouvir a mensagem";
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "metadata";
    audio.src = src;
    audio.setAttribute("aria-label", "Mensagem de voz");
    let counted = false;
    audio.addEventListener("play", () => {
      if (counted) return;
      counted = true;
      trackEvent("audio_play", { title: title || "" });
    });
    audio.addEventListener("pause", () => {
      if (audio.ended || !audio.currentTime) return;
      trackEvent("audio_pause", {
        title: title || "",
        seconds: Math.round(audio.currentTime),
        duration: Math.round(audio.duration || 0)
      });
    });
    audio.addEventListener("ended", () => {
      trackEvent("audio_ended", {
        title: title || "",
        seconds: Math.round(audio.currentTime)
      });
    });
    wrap.append(label, audio);
    return wrap;
  }

  /* Resposta da Dulcénia: texto e/ou áudio, guardados no Supabase. */
  function buildSecretReply() {
    const section = document.createElement("section");
    section.className = "secret-reply";
    section.innerHTML = `
      <h4>Deixar uma resposta</h4>
      <p class="secret-reply-hint">Podes escrever, gravar a tua voz ou escolher um áudio.</p>
      <textarea class="secret-reply-text" rows="3" maxlength="3000" placeholder="Escreve aqui a tua resposta…"></textarea>
      <div class="secret-reply-actions">
        <button class="btn btn-ghost" type="button" data-reply-record>Gravar áudio</button>
        <label class="btn btn-ghost secret-reply-file">Escolher áudio<input type="file" accept="audio/*" data-reply-file hidden></label>
        <button class="btn btn-gold" type="button" data-reply-send>Enviar resposta</button>
      </div>
      <audio class="secret-reply-preview" controls hidden></audio>
      <p class="secret-reply-status" role="status"></p>`;

    const textarea = section.querySelector(".secret-reply-text");
    const recordButton = section.querySelector("[data-reply-record]");
    const fileInput = section.querySelector("[data-reply-file]");
    const sendButton = section.querySelector("[data-reply-send]");
    const preview = section.querySelector(".secret-reply-preview");
    const status = section.querySelector(".secret-reply-status");

    let recorded = null;
    let recorder = null;
    let stream = null;
    let chunks = [];
    let previewUrl = "";

    const say = (text) => {
      if (status) status.textContent = text;
    };

    const stopStream = () => {
      stream?.getTracks().forEach((item) => item.stop());
      stream = null;
    };

    const showPreview = (blob) => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      previewUrl = URL.createObjectURL(blob);
      preview.src = previewUrl;
      preview.hidden = false;
    };

    const setBusy = (busy) => {
      recordButton.disabled = busy;
      sendButton.disabled = busy;
      fileInput.disabled = busy;
    };

    recordButton?.addEventListener("click", async () => {
      if (recorder?.state === "recording") {
        recorder.stop();
        return;
      }
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        fileInput?.click();
        say("O microfone não está disponível. Escolhe um ficheiro de áudio.");
        return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = [];
        const types = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];
        const mime = types.find((type) => MediaRecorder.isTypeSupported(type)) || "";
        recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
        recorder.ondataavailable = (event) => {
          if (event.data?.size) chunks.push(event.data);
        };
        recorder.onstop = () => {
          recorded = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
          showPreview(recorded);
          recordButton.textContent = "Gravar outra vez";
          say("Áudio gravado. Podes ouvir antes de enviar.");
          stopStream();
        };
        recorder.start();
        recordButton.textContent = "Parar gravação";
        say("A gravar…");
      } catch {
        stopStream();
        say("Não foi possível usar o microfone. Escolhe um ficheiro de áudio.");
      }
    });

    fileInput?.addEventListener("change", () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      recorded = file;
      showPreview(file);
      recordButton.textContent = "Gravar outra vez";
      say("Áudio escolhido. Podes ouvir antes de enviar.");
    });

    sendButton?.addEventListener("click", async () => {
      const track = window.DULCENIA_TRACK;
      const message = textarea?.value.trim() || "";
      if (!message && !recorded) {
        say("Escreve algo ou grava um áudio antes de enviar.");
        return;
      }
      if (!track?.submitReply) {
        say("A resposta não está disponível neste momento.");
        return;
      }
      setBusy(true);
      say("A enviar…");
      try {
        let audioPath = null;
        if (recorded) audioPath = await track.uploadAudio(recorded);
        await track.submitReply({ message, audioPath });
        textarea.value = "";
        recorded = null;
        preview.hidden = true;
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        previewUrl = "";
        recordButton.textContent = "Gravar áudio";
        say("Resposta enviada. Obrigada! 🤍");
      } catch (error) {
        say(error.message || "Não foi possível enviar. Tenta outra vez.");
      } finally {
        setBusy(false);
      }
    });

    const dialog = $("#secretDialog");
    dialog?.addEventListener("close", () => {
      stopStream();
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      previewUrl = "";
    }, { once: true });

    return section;
  }

  function openSecretLetter(title, body) {
    const dialog = $("#secretDialog");
    if (!dialog) return;
    $("#secretTitle").textContent = title || "Para ti";
    const target = $("#secretBody");
    const raw = String(body || "");
    const lines = raw.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const keyLine = lines.find((line) => line.startsWith("aes-gcm:"));
    const audioLine = lines.find((line) => line.startsWith("audio:"));
    const token = keyLine ? keyLine.slice("aes-gcm:".length).trim() : "";
    const audioUrl = audioLine ? audioLine.slice("audio:".length).trim() : "";
    const textBody = lines
      .filter((line) => !line.startsWith("aes-gcm:") && !line.startsWith("audio:"))
      .join("\n");

    if (target) {
      target.textContent = "";
      /* Ordem: áudio, imagem manuscrita e, no fim, a resposta. */
      const player = buildSecretAudio(audioUrl, title);
      if (player) target.appendChild(player);

      if (token) {
        const slot = document.createElement("p");
        slot.className = "secret-loading";
        slot.textContent = "A revelar a carta manuscrita…";
        target.appendChild(slot);
        decryptSecretLetter(token)
          .then((plain) => {
            const url = URL.createObjectURL(new Blob([plain], { type: "image/webp" }));
            const img = new Image();
            img.className = "letter-image secret-letter-image";
            img.alt = title || "Carta manuscrita";
            img.src = url;
            slot.replaceWith(img);
            dialog.addEventListener("close", () => URL.revokeObjectURL(url), { once: true });
          })
          .catch(() => {
            slot.className = "secret-error";
            slot.textContent = "Não foi possível revelar a imagem da carta. Tenta novamente mais tarde.";
          });
      } else if (textBody) {
        const text = document.createElement("p");
        text.className = "secret-text";
        text.textContent = textBody;
        target.appendChild(text);
      }

      /* A resposta fica sempre depois da imagem, mesmo que a imagem
         demore a decifrar. */
      target.appendChild(buildSecretReply());
    }
    dialog.showModal();
    trackEvent("letter_open", {
      title: title || "",
      has_audio: Boolean(audioUrl),
      has_image: Boolean(token)
    });
    FX.celebrate();
    FX.confetti(140);
  }

  function initSecretLetter() {
    const form = $("#codeForm");
    if (!form) return;
    const input = $("#codeInput");
    const button = $("#codeBtn");
    const message = $("#codeMsg");

    const say = (text, isError = false) => {
      if (!message) return;
      message.textContent = text;
      message.classList.toggle("err", isError);
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const raw = (input?.value || "").trim();
      const code = normalizeSecretCode(raw);

      if (!code) return say("Escreve o código que recebeste.", true);
      if (code.length > 40) return say("O código é demasiado longo.", true);
      if (!SB.ready) return say("Falta configurar o Supabase em config.js.", true);

      button.disabled = true;
      const previous = button.textContent;
      button.textContent = "A decifrar…";
      say("A procurar a tua mensagem…");

      try {
        const res = await fetch(`${SB.url}/functions/v1/open-special-letter`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: SB.key,
            Authorization: `Bearer ${SB.key}`
          },
          body: JSON.stringify({ code })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          trackEvent("code_fail", {
            reason: String(data.error || "invalid").slice(0, 120),
            length: code.length
          });
          throw new Error(data.error || "Código inválido ou já utilizado.");
        }

        say("");
        await playSecretSuspense();
        trackEvent("code_success", { length: code.length });
        openSecretLetter(data.title, data.body);
        form.reset();
      } catch (error) {
        say(error.message || "Não foi possível abrir a carta neste momento.", true);
      } finally {
        button.disabled = false;
        button.textContent = previous;
      }
    });

    /* A carta reservada é só para leitura: sem cópia, impressão ou descarregamento.
       A caixa de resposta é a exceção: precisa de colar e selecionar texto. */
    const dialog = $("#secretDialog");
    dialog?.addEventListener("contextmenu", (event) => {
      if (event.target.closest(".secret-reply")) return;
      event.preventDefault();
    });
    dialog?.addEventListener("dragstart", (event) => {
      if (event.target.closest(".secret-reply")) return;
      event.preventDefault();
    });
    document.addEventListener("keydown", (event) => {
      if (!dialog?.open) return;
      if (event.target.closest?.(".secret-reply")) return;
      const key = String(event.key || "").toLowerCase();
      if ((event.ctrlKey || event.metaKey) && ["p", "s", "c", "a", "u"].includes(key)) {
        event.preventDefault();
        say("Esta mensagem é só para leitura.", true);
        toast("Esta mensagem é só para leitura.");
      }
    });
    window.addEventListener("beforeprint", () => {
      if (dialog?.open) document.body.classList.add("printing-secret");
    });
    window.addEventListener("afterprint", () => {
      document.body.classList.remove("printing-secret");
    });
  }

  /* ---------------- Finale: apagar as velas ---------------- */
  let blowing = false;
  let blowFrame = 0;
  let blown = false;
  let voiceUrl = "";

  function setHoldProgress(progress) {
    const button = $("#blow");
    if (button) button.style.setProperty("--p", (progress * 100).toFixed(1));
  }

  function blowCandles() {
    const button = $("#blow");
    if (blown || blowing || !button) return;
    blowing = true;
    button.disabled = true;
    button.classList.add("holding");
    button.textContent = "A apagar…";
    setHoldProgress(0);

    const duration = reduceMotion ? 260 : 1500;
    const begin = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - begin) / duration);
      setHoldProgress(progress);
      if (progress < 1) {
        blowFrame = requestAnimationFrame(step);
        return;
      }
      blowing = false;
      finishBlow();
    };
    blowFrame = requestAnimationFrame(step);
  }

  function finishBlow() {
    const button = $("#blow");
    const cake = $("#cake");
    blown = true;
    blowing = false;
    cancelAnimationFrame(blowFrame);
    setHoldProgress(1);
    if (button) {
      button.classList.remove("holding");
      button.disabled = true;
      button.textContent = "Velas apagadas ✦";
    }
    cake?.classList.add("blown");
    document.querySelector(".blow-hint")?.setAttribute("hidden", "");

    document.body.classList.add("gold");
    $("#themeColor")?.setAttribute("content", "#e9f9fd");

    FX.celebrate();
    FX.confetti(150);

    const message = $("#finalMsg");
    if (message) {
      message.hidden = false;
      setTimeout(() => message.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" }), 280);
    }

    const voiceBox = $("#voiceBox");
    const audio = $("#voiceAudio");
    if (voiceBox && audio && voiceUrl) {
      audio.src = voiceUrl;
      voiceBox.hidden = false;
    }
  }

  async function initVoice() {
    let url = safeUrl(C.finale?.voiceUrl);
    const rows = await SB.rows("site_settings", "select=setting_value&setting_key=eq.voice_message");
    const remote = rows && rows[0] ? safeUrl(rows[0].setting_value) : "";
    if (remote) url = remote;
    voiceUrl = url;
    const audio = $("#voiceAudio");
    if (audio && url) audio.src = url;
  }

  /* ---------------- Faíscas do bolo ---------------- */
  function initCakeSparkles() {
    const cake = $("#cake");
    const canvas = $("#cakeFx");
    if (!cake || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    let last = 0;
    const parts = [];
    const tips = [];

    function measure() {
      const cr = cake.getBoundingClientRect();
      if (!cr.width) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cr.width;
      h = cr.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      tips.length = 0;
      cake.querySelectorAll(".sparkler").forEach((el) => {
        const r = el.getBoundingClientRect();
        tips.push({ x: r.left - cr.left + r.width / 2, y: r.top - cr.top + 4 });
      });
    }

    function spawn() {
      tips.forEach((tip) => {
        for (let i = 0; i < 3; i++) {
          parts.push({
            x: tip.x + (Math.random() - 0.5) * 4,
            y: tip.y + (Math.random() - 0.5) * 4,
            vx: (Math.random() - 0.5) * 1.5,
            vy: -(0.4 + Math.random() * 1.8),
            life: 0,
            max: 24 + Math.random() * 26,
            size: 0.8 + Math.random() * 1.5,
            gold: Math.random() < 0.45
          });
        }
      });
    }

    function frame(ts) {
      const dt = Math.min(2.5, (ts - last) / 16.67);
      last = ts;
      ctx.clearRect(0, 0, w, h);
      if (!cake.classList.contains("blown")) spawn();

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life += dt;
        p.vy += 0.055 * dt;
        p.vx *= 0.99;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const fade = 1 - p.life / p.max;
        if (fade <= 0) { parts.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(0, fade);
        ctx.fillStyle = p.gold ? "#ffe6a0" : "#eafcff";
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.gold ? "rgba(255,200,90,.9)" : "rgba(140,240,255,.9)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, 6.283);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      if (parts.length && running) {
        raf = requestAnimationFrame(frame);
      } else {
        raf = 0;
        if (cake.classList.contains("blown")) running = false;
      }
    }

    function startFx() {
      if (reduceMotion || running) return;
      running = true;
      measure();
      last = performance.now();
      if (!raf) raf = requestAnimationFrame(frame);
    }

    function stopFx() {
      running = false;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      parts.length = 0;
      if (w && h) ctx.clearRect(0, 0, w, h);
    }

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) startFx();
          else stopFx();
        });
      }, { threshold: 0.15 });
      io.observe(cake);
    } else {
      startFx();
    }

    window.addEventListener("resize", () => { if (running) measure(); });
  }

  /* ---------------- Música ---------------- */
  const music = $("#music");
  let musicWanted = false;
  let musicBroken = false;
  let musicFade = 0;
  let resumeMusicAfterVideo = false;
  let playlist = [];
  let playlistIndex = 0;
  let musicLoading = true;
  let musicPending = null;
  let trackTimer = 0;
  let switchTimer = 0;
  /* Tempo que cada música toca antes de dar lugar à seguinte.
     Dá tempo para a música respirar, sem cortes bruscos. */
  const TRACK_MS = 75000;
  let offsetForUrl = "";

  /* Fração inicial de cada música (0.5 = meio). */
  function trackStartAt(item) {
    if (!item) return 0;
    if (Number.isFinite(item.startAt) && item.startAt > 0) {
      return Math.min(0.9, item.startAt);
    }
    let decoded = item.url || String(item);
    try { decoded = decodeURIComponent(decoded); } catch { /* ignorar */ }
    const key = decoded.toLowerCase().replace(/[^a-z0-9]/g, "");
    for (const rule of (C.music && C.music.startAtRules) || []) {
      const match = String(rule.match || "").toLowerCase().replace(/[^a-z0-9]/g, "");
      if (match && key.includes(match)) return Math.min(0.9, Number(rule.at) || 0);
    }
    if (key.includes("ilovelord") || key.includes("infinitamentemais")) return 0.5;
    return 0;
  }

  function seekTrackStart() {
    const item = playlist[playlistIndex];
    if (!music || !item) return;
    const at = trackStartAt(item);
    if (!at || offsetForUrl === item.url) return;
    if (!Number.isFinite(music.duration) || music.duration <= 2) return;
    offsetForUrl = item.url;
    const target = Math.min(music.duration - 0.8, music.duration * at);
    if (target > 0.5 && Math.abs(music.currentTime - target) > 2) {
      try { music.currentTime = target; } catch { /* ignorar */ }
    }
  }

  function shufflePlaylist() {
    for (let i = playlist.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [playlist[i], playlist[j]] = [playlist[j], playlist[i]];
    }
  }

  /* Agenda a troca automática daqui a TRACK_MS. */
  function scheduleNext() {
    clearTimeout(trackTimer);
    if (!musicWanted || playlist.length < 2) return;
    trackTimer = setTimeout(() => nextTrack(), TRACK_MS);
  }

  /* Começa a tocar a música que está escolhida, esperando pelos dados se for preciso. */
  function playCurrent(target = 0.55, ms = 1600) {
    if (!music || !musicWanted) return;
    music.volume = 0;
    seekTrackStart();
    const go = (attempt = 0) => {
      if (!musicWanted) return;
      seekTrackStart();
      music.play()
        .then(() => fadeMusicTo(target, ms))
        .catch(() => {
          if (attempt > 3) return;
          if (music.readyState >= 2) {
            go(attempt + 1);
          } else {
            music.addEventListener("canplay", () => go(attempt + 1), { once: true });
          }
        });
    };
    go();
  }

  /* Passa para a música seguinte da lista, com uma descida de volume suave. */
  function nextTrack() {
    clearTimeout(trackTimer);
    clearTimeout(switchTimer);
    if (!music) return;

    if (playlist.length < 2) {
      if (playlist.length === 1) {
        offsetForUrl = "";
        music.currentTime = 0;
        if (musicWanted) music.play().catch(() => {});
        scheduleNext();
      }
      return;
    }

    const advance = () => {
      playlistIndex = (playlistIndex + 1) % playlist.length;
      offsetForUrl = "";
      music.src = playlist[playlistIndex].url;
      try { music.load(); } catch { /* ignorar */ }
      playCurrent();
    };

    if (musicWanted && !music.paused) {
      /* 1,4 s a descer + 1,4 s a subir: a troca quase não se nota. */
      fadeMusicTo(0, 1400);
      switchTimer = setTimeout(advance, 1460);
    } else {
      advance();
    }
  }

  function syncSound() {
    const button = $("#sound");
    if (!button) return;
    const on = Boolean(musicWanted && music && !music.paused);
    button.setAttribute("aria-pressed", String(on));
    button.setAttribute("aria-label", on ? "Desligar música" : "Ligar música");
  }

  function setMusic(on, target = 0.55, ms = 700, quiet = false) {
    if (!music) return;
    /* Ainda a descobrir as músicas: guarda o pedido e aplica no fim. */
    if (musicLoading) {
      musicPending = { on, target, ms, quiet };
      return;
    }
    if (!on) {
      musicFade += 1;
      clearTimeout(trackTimer);
      clearTimeout(switchTimer);
      music.pause();
      musicWanted = false;
      syncSound();
      return;
    }
    if (musicBroken || !music.getAttribute("src")) {
      if (!quiet) toast("A música ainda não está disponível.");
      return;
    }
    if (musicWanted && !music.paused) {
      fadeMusicTo(target, ms);
      return;
    }
    music.volume = 0;
    seekTrackStart();
    music.play().then(() => {
      musicWanted = true;
      fadeMusicTo(target, ms);
      syncSound();
    }).catch(() => {
      musicWanted = false;
      syncSound();
      if (!quiet) toast("A música ainda não está disponível.");
    });
  }

  function fadeMusicTo(target, ms) {
    if (!music) return;
    const token = ++musicFade;
    const from = music.volume;
    const start = performance.now();
    const step = (now) => {
      if (token !== musicFade || !musicWanted) return;
      const k = Math.min(1, Math.max(0, (now - start) / ms));
      const volume = from + (target - from) * k;
      music.volume = Math.min(1, Math.max(0, volume));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function toggleMusic() {
    if (musicWanted && music && !music.paused) setMusic(false);
    else setMusic(true);
  }

  function disableMusic() {
    musicBroken = true;
    ["#sound", "#heroMusic"].forEach((selector) => {
      const button = $(selector);
      if (!button) return;
      button.disabled = true;
      button.setAttribute("aria-disabled", "true");
      button.title = "Música ainda não adicionada";
    });
    const note = $(".gate-note");
    if (note) note.textContent = "A música será adicionada em breve.";
    syncSound();
  }

  function musicItem(value) {
    if (typeof value === "string") {
      const url = safeUrl(value);
      return url ? { url, startAt: 0, title: "" } : null;
    }
    if (!value || typeof value !== "object") return null;
    const url = safeUrl(value.url);
    if (!url) return null;
    return {
      url,
      title: value.title || "",
      startAt: Number.isFinite(value.startAt) ? Math.min(0.9, value.startAt) : 0
    };
  }

  async function initMusic() {
    if (!music) return;
    music.removeAttribute("loop");
    music.addEventListener("loadedmetadata", seekTrackStart);

    /* 1. Valor imediato — o botão já funciona antes da resposta do Supabase. */
    const localList = (Array.isArray(C.music?.playlist) ? C.music.playlist : [])
      .map(musicItem)
      .filter(Boolean);
    const fallbackUrl = safeUrl(C.music?.url) || "assets/music.mp3";
    playlist = localList.length
      ? localList.slice()
      : [musicItem(fallbackUrl) || { url: fallbackUrl, startAt: 0, title: "" }];
    playlistIndex = 0;
    offsetForUrl = "";
    music.src = playlist[0].url;

    /* 2. Lista de músicas + música principal guardadas em site_settings. */
    try {
      const rows = await SB.rows(
        "site_settings",
        "select=setting_key,setting_value&setting_key=in.(music_url,music_playlist)"
      );
      const map = {};
      (rows || []).forEach((row) => { map[row.setting_key] = row.setting_value; });

      let list = localList.slice();
      if (!list.length && map.music_playlist) {
        try {
          const parsed = JSON.parse(map.music_playlist);
          if (Array.isArray(parsed)) list = parsed.map(musicItem).filter(Boolean);
        } catch { /* formato inválido: ignora */ }
      }
      if (!list.length && map.music_url) {
        const item = musicItem(map.music_url);
        if (item) list = [item];
      }
      if (!list.length && C.music?.url) {
        const item = musicItem(C.music.url);
        if (item) list = [item];
      }
      if (list.length) {
        playlist = list;
        playlistIndex = 0;
        offsetForUrl = "";
        music.src = playlist[0].url;
      }
    } catch { /* sem rede: fica a lista local */ }

    /* 3. Começa numa música diferente a cada visita. */
    shufflePlaylist();
    playlistIndex = 0;
    offsetForUrl = "";
    if (playlist.length) music.src = playlist[0].url;

    /* 4. Se o ficheiro não existir, desativar os controlos em vez de falhar. */
    try {
      const res = await fetch(music.src, { method: "HEAD", cache: "no-store" });
      if (!res.ok) throw new Error(String(res.status));
    } catch {
      if (playlist.length > 1) {
        nextTrack();
      } else {
        disableMusic();
      }
    }
    musicLoading = false;
    if (musicPending) {
      const pending = musicPending;
      musicPending = null;
      setMusic(pending.on, pending.target, pending.ms, pending.quiet);
    }
    syncSound();
  }

  /* ---------------- Abertura cinematográfica ---------------- */
  const curtain = $("#curtain");
  let audioCtx = null;

  function ensureAudio() {
    if (audioCtx) return audioCtx;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try {
      audioCtx = new Ctx();
    } catch {
      audioCtx = null;
    }
    return audioCtx;
  }

  /* Um "boom" sintetizado: trovão grave + estalido de fogo. */
  function boom(ctx, when = 0, level = 1) {
    if (!ctx) return;
    const t0 = ctx.currentTime + when;
    const out = ctx.destination;

    const thump = ctx.createOscillator();
    const thumpGain = ctx.createGain();
    thump.type = "sine";
    thump.frequency.setValueAtTime(140, t0);
    thump.frequency.exponentialRampToValueAtTime(42, t0 + 0.55);
    thumpGain.gain.setValueAtTime(0.0001, t0);
    thumpGain.gain.exponentialRampToValueAtTime(0.85 * level, t0 + 0.03);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.9);
    thump.connect(thumpGain).connect(out);
    thump.start(t0);
    thump.stop(t0 + 1);

    const dur = 0.85;
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const k = i / data.length;
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - k, 2.6);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2400, t0);
    filter.frequency.exponentialRampToValueAtTime(320, t0 + 0.7);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.32 * level, t0);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.8);
    noise.connect(filter).connect(noiseGain).connect(out);
    noise.start(t0);
  }

  function buildStars(container, count = 90) {
    if (!container || container.childElementCount) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const star = document.createElement("i");
      star.className = "star";
      const size = (1 + Math.random() * 2.2).toFixed(2);
      star.style.cssText =
        `left:${(Math.random() * 100).toFixed(2)}%;top:${(Math.random() * 100).toFixed(2)}%;` +
        `--s:${size}px;--d:${(Math.random() * 3.6).toFixed(2)}s;--dur:${(1.8 + Math.random() * 2.6).toFixed(2)}s`;
      frag.appendChild(star);
    }
    container.appendChild(frag);
  }

  /* Estalido contínuo de fogo-de-artifício (chuva de crepitações). */
  function crackleBed(ctx, level = 0.09) {
    if (!ctx) return () => {};
    const dur = 2.4;
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    const clicks = Math.floor(dur * 110);
    for (let c = 0; c < clicks; c++) {
      const at = Math.floor(Math.random() * data.length);
      const amp = (0.25 + Math.random() * 0.6) * 0.5;
      const len = 50 + Math.random() * 130;
      for (let k = 0; k < len && at + k < data.length; k++) {
        data[at + k] += (Math.random() * 2 - 1) * amp * Math.pow(1 - k / len, 3);
      }
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 900;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(level, ctx.currentTime + 1.2);
    src.connect(hp).connect(gain).connect(ctx.destination);
    src.start();
    return (fadeMs = 900) => {
      try {
        const now = ctx.currentTime;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + fadeMs / 1000);
        src.stop(now + fadeMs / 1000 + 0.05);
      } catch { /* já parado */ }
    };
  }

  /* Pequeno estalido seco, como alguém a escrever cada letra. */
  function typingClick(ctx, level = 0.14) {
    if (!ctx) return;
    const t0 = ctx.currentTime;

    const dur = 0.045;
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const k = i / data.length;
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - k, 5);
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1700 + Math.random() * 1500;
    bp.Q.value = 1.1;
    const g = ctx.createGain();
    g.gain.setValueAtTime(level, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.055);
    src.connect(bp).connect(g).connect(ctx.destination);
    src.start(t0);

    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(700 + Math.random() * 460, t0);
    og.gain.setValueAtTime(level * 0.3, t0);
    og.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.035);
    osc.connect(og).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 0.04);
  }

  /* Sininhos suaves para o momento de suspense. */
  function chime(ctx, notes = [523.25, 659.25, 783.99], level = 0.06) {
    if (!ctx) return;
    notes.forEach((freq, i) => {
      const t0 = ctx.currentTime + i * 0.16;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(level, t0 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.35);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 1.45);
    });
  }

  /* Escreve o texto letra a letra. */
  function typeInto(el, text, speed, ctx) {
    return new Promise((resolve) => {
      if (!el) return resolve();
      el.textContent = "";
      if (reduceMotion) {
        el.textContent = text;
        return resolve();
      }
      el.classList.add("is-typing");
      let i = 0;
      const step = () => {
        if (i >= text.length) {
          el.classList.remove("is-typing");
          return resolve();
        }
        el.textContent += text[i];
        if (text[i] !== " ") typingClick(ctx, 0.11 + Math.random() * 0.06);
        i++;
        setTimeout(step, speed + Math.random() * 45);
      };
      setTimeout(step, 320);
    });
  }

  async function typeCurtain() {
    const ctx = ensureAudio();
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
    const happy = $("#typeHappy");
    const title = $("#typeTitle");
    if (!happy || !title) return;
    await typeInto(happy, "Happy Birthday", 92, ctx);
    await new Promise((resolve) => setTimeout(resolve, 170));
    await typeInto(title, "DULL", 155, ctx);
    chime(ctx, [523.25, 659.25, 783.99, 1046.5], 0.055);
  }

  /* Um pequeno momento de suspense antes de tudo começar. */
  function playSuspense() {
    const box = $("#suspense");
    if (!box || reduceMotion) return Promise.resolve();

    const text = $("#suspenseText");
    const sub = $("#suspenseSub");
    if (text) text.textContent = "Há algo especial preparado para ti…";
    if (sub) sub.textContent = "Respira fundo. O melhor está a chegar.";

    buildStars($("#suspenseStars"), 80);
    box.hidden = false;
    void box.offsetWidth;
    box.classList.add("is-live");

    const ctx = ensureAudio();
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
    chime(ctx, [392, 523.25, 659.25], 0.05);

    const setText = (message) => {
      if (!text) return;
      text.textContent = message;
      text.classList.remove("swap");
      void text.offsetWidth;
      text.classList.add("swap");
    };

    return new Promise((resolve) => {
      setTimeout(() => setText("Fecha os olhos por um instante…"), 1500);
      setTimeout(() => {
        box.classList.add("is-open");
        chime(ctx, [659.25, 783.99, 987.77], 0.06);
      }, 2600);
      setTimeout(() => {
        setText("O melhor está a chegar.");
        if (sub) sub.textContent = "Prepara o coração.";
      }, 3250);
      setTimeout(() => {
        box.classList.add("is-done");
        setTimeout(() => {
          box.hidden = true;
          box.classList.remove("is-live", "is-open", "is-done");
          resolve();
        }, 1000);
      }, 4350);
    });
  }

  let experienceStarted = false;

  function beginExperience() {
    if (experienceStarted) return;
    experienceStarted = true;
    const gate = $("#gate");
    gate?.classList.add("is-open");
    gate?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked");
    $("#inicio")?.scrollIntoView({ behavior: "auto", block: "start" });

    /* A música começa logo, no gesto do clique.
       Tentamos tocar já para não perder o gesto do utilizador (importante no telemóvel). */
    if (music) {
      music.volume = 0;
      seekTrackStart();
      music.play().catch(() => {});
    }
    setMusic(true, reduceMotion ? 0.55 : 0.18, 1600, true);
    playSuspense().then(cinematicOpening);
  }

  function cinematicOpening() {
    const showTime = reduceMotion ? 0 : 10000;

    let stopCrackle = () => {};
    let fountainTimer = 0;

    if (curtain && !reduceMotion) {
      buildStars($("#curtainStars"), 100);
      curtain.hidden = false;
      document.body.classList.add("opening");
      void curtain.offsetWidth;
      curtain.classList.add("is-live");
      typeCurtain();

      const ctx = ensureAudio();
      if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
      stopCrackle = crackleBed(ctx, 0.085);

      /* 20 fogos espalhados pelos 10 segundos. */
      for (let i = 0; i < 20; i++) {
        const delay = Math.round((i / 20) * (showTime - 900) + Math.random() * 260);
        setTimeout(() => {
          FX.burst(
            window.innerWidth * (0.10 + Math.random() * 0.80),
            window.innerHeight * (0.08 + Math.random() * 0.46),
            i % 5 === 4 ? 140 : 95,
            i % 5 === 4 ? 6.4 : 5.4
          );
          if (ctx) boom(ctx, 0, 0.45 + Math.random() * 0.25);
        }, delay);
      }

      /* 4 fontes que ardem do princípio ao fim da abertura. */
      const columns = [0.1, 0.37, 0.63, 0.9];
      fountainTimer = window.setInterval(() => {
        const t = performance.now() / 1000;
        columns.forEach((col, i) => {
          const sway = Math.sin(t * 1.6 + i * 1.9) * 10;
          FX.fountain(window.innerWidth * col + sway, window.innerHeight * 0.9, 3, 11.5);
        });
      }, 45);
    }

    /* A música cresce devagar enquanto o cortinado sobe. */
    setMusic(true, reduceMotion ? 0.55 : 0.32, 1600, true);

    setTimeout(() => {
      if (fountainTimer) clearInterval(fountainTimer);
      stopCrackle(1100);
      if (curtain && !reduceMotion) {
        curtain.classList.add("is-done");
        setTimeout(() => {
          curtain.hidden = true;
          document.body.classList.remove("opening");
        }, 1300);
      }
      setMusic(true, 0.55, 2000, true);
    }, showTime);
  }

  /* ---------------- Temas ---------------- */
  const THEME_KEY = "dulcenia-theme";
  const THEMES = ["night", "day", "vision"];
  const THEME_LABELS = {
    night: "Noite estrelada",
    day: "De dia",
    vision: "Visão noturna"
  };

  function applyTheme(theme, persist = true) {
    const value = THEMES.includes(theme) ? theme : "night";
    document.documentElement.dataset.theme = value;
    const colors = { night: "#04121a", day: "#f4fbfd", vision: "#040806" };
    $("#themeColor")?.setAttribute("content", colors[value]);
    $$("[data-theme-opt]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.themeOpt === value));
    });
    const button = $("#themeBtn");
    if (button) {
      button.setAttribute("aria-label", `Tema: ${THEME_LABELS[value]}. Mudar tema`);
      button.title = THEME_LABELS[value];
    }
    if (persist) {
      try { localStorage.setItem(THEME_KEY, value); } catch { /* ignorar */ }
    }
  }

  function initThemes() {
    let saved = "night";
    try { saved = localStorage.getItem(THEME_KEY) || "night"; } catch { /* ignorar */ }
    applyTheme(saved, false);

    const button = $("#themeBtn");
    const menu = $("#themeMenu");
    const closeMenu = () => {
      if (menu) menu.hidden = true;
      button?.setAttribute("aria-expanded", "false");
    };

    button?.addEventListener("click", (event) => {
      event.stopPropagation();
      if (!menu) return;
      menu.hidden = !menu.hidden;
      button.setAttribute("aria-expanded", String(!menu.hidden));
    });
    $$("[data-theme-opt]").forEach((option) => {
      option.addEventListener("click", () => {
        applyTheme(option.dataset.themeOpt);
        closeMenu();
      });
    });
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".theme-picker")) closeMenu();
    });
  }

  /* ---------------- Arranque ---------------- */

  /* Primeiro ecrã: pede o nome, registra a visita e revela a abertura. */
  async function submitName() {
    const nameGate = $("#nameGate");
    if (!nameGate || nameGate.classList.contains("is-open")) return;
    const input = $("#visitorName");
    const msg = $("#visitorNameMsg");
    const button = $("#nameContinue");
    if (!input) {
      revealGate();
      return;
    }
    const raw = (input.value || "").trim().replace(/\s+/g, " ");

    if (raw.length < 2) {
      if (msg) msg.textContent = "Escreve o teu nome para entrar.";
      input.focus();
      return;
    }
    if (msg) msg.textContent = "";

    const track = window.DULCENIA_TRACK;
    if (button) {
      button.disabled = true;
      button.textContent = "A entrar…";
    }
    try {
      if (track?.identify) await track.identify(raw);
      const params = new URLSearchParams(location.search);
      track?.track?.("visit", {
        path: location.pathname,
        referrer: document.referrer || "",
        query: location.search || "",
        source: params.get("origem") || params.get("utm_source") || params.get("src") || ""
      });
    } catch {
      /* Mesmo sem registo, a abertura aparece. */
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = "Entrar";
      }
    }
    revealGate();
  }

  function revealGate() {
    const nameGate = $("#nameGate");
    nameGate?.classList.add("is-open");
    nameGate?.setAttribute("aria-hidden", "true");
    $("#enter")?.focus({ preventScroll: true });
  }

  function initGateName() {
    const input = $("#visitorName");
    if (!input) return;
    const params = new URLSearchParams(location.search);
    const saved = window.DULCENIA_TRACK?.visitor?.name || "";
    const hinted = params.get("nome") || params.get("name") || "";
    const dulcenia = params.get("dulcenia");
    input.value = (dulcenia === "1" ? "Dulcénia" : hinted || saved).slice(0, 60);
    input.addEventListener("input", () => {
      const msg = $("#visitorNameMsg");
      if (msg) msg.textContent = "";
    });
    $("#gateName")?.addEventListener("submit", (event) => {
      event.preventDefault();
      submitName();
    });
  }

  function bindEvents() {
    /* Abertura */
    $("#enter")?.addEventListener("click", beginExperience);

    /* Música */
    $("#sound")?.addEventListener("click", toggleMusic);
    $("#heroMusic")?.addEventListener("click", toggleMusic);
    music?.addEventListener("play", () => { musicWanted = true; syncSound(); scheduleNext(); });
    music?.addEventListener("pause", () => { syncSound(); clearTimeout(trackTimer); });
    music?.addEventListener("ended", nextTrack);
    music?.addEventListener("error", () => {
      /* Uma música da lista pode falhar: tenta a seguinte. */
      if (playlist.length > 1) {
        nextTrack();
        return;
      }
      musicBroken = true;
      musicWanted = false;
      syncSound();
    });

    /* Galeria */
    $("#gallery")?.addEventListener("click", (event) => {
      const figure = event.target.closest("[data-photo]");
      if (figure) openLightbox(Number(figure.dataset.photo));
    });
    $("#gallery")?.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const figure = event.target.closest("[data-photo]");
      if (!figure) return;
      event.preventDefault();
      openLightbox(Number(figure.dataset.photo));
    });

    /* Lightbox */
    $("#lightbox")?.addEventListener("click", (event) => {
      const action = event.target.closest("[data-lb]")?.dataset.lb;
      if (action === "close") $("#lightbox").close();
      if (action === "prev") openLightbox(lightboxIndex - 1);
      if (action === "next") openLightbox(lightboxIndex + 1);
      if (action === "download") {
        const photo = photos[lightboxIndex];
        if (photo) downloadFile(photo.src, "dulcenia-fotografia-" + (lightboxIndex + 1));
      }
    });
    document.addEventListener("keydown", (event) => {
      if (!$("#lightbox")?.open) return;
      if (event.key === "ArrowRight") { event.preventDefault(); openLightbox(lightboxIndex + 1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); openLightbox(lightboxIndex - 1); }
    });

    /* Vídeos e cartas */
    document.addEventListener("click", (event) => {
      const play = event.target.closest("[data-video]");
      if (play) openVideo(play);
      const letter = event.target.closest("[data-letter]");
      if (letter) openLetter(Number(letter.dataset.letter));
    });

    /* Baixar o vídeo que está aberto. */
    $("#videoDownload")?.addEventListener("click", () => {
      if (currentVideoUrl) downloadFile(currentVideoUrl, "dulcenia-video");
    });

    /* Ecrã inteiro sem interromper a reprodução. */
    $("#videoFullscreen")?.addEventListener("click", toggleVideoFullscreen);
    document.addEventListener("fullscreenchange", resumeAfterFullscreen);
    document.addEventListener("webkitfullscreenchange", resumeAfterFullscreen);

    /* Diálogos */
    $$("dialog").forEach((dialog) => {
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
      });
      dialog.addEventListener("close", () => {
        if (dialog.id === "videoDialog") {
          const player = $("#videoPlayer");
          clearTimeout(videoResumeTimer);
          if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
          dialog.classList.remove("cinema");
          if (player) {
            player.pause();
            player.removeAttribute("src");
            player.load();
          }
          fsResumeUntil = 0;
          videoFullscreenLabel();
          /* Retoma a música se estava a tocar antes do vídeo. */
          if (resumeMusicAfterVideo) {
            resumeMusicAfterVideo = false;
            if (musicWanted && music) music.play().catch(() => {});
          }
        }
        if (dialog.id === "lightbox") $("#lbImg")?.removeAttribute("src");
      });
    });

    /* O vídeo deve continuar até ao fim, mesmo sem ecrã inteiro.
       Só não insistimos se a pausa vier de um toque do utilizador. */
    const player = $("#videoPlayer");
    if (player) {
      player.addEventListener("pointerdown", () => { lastPlayerTouch = Date.now(); });
      player.addEventListener("pause", () => {
        const dialog = $("#videoDialog");
        if (!dialog?.open || player.ended) return;
        const enteringFullscreen = Date.now() < fsResumeUntil;
        if (!enteringFullscreen && Date.now() - lastPlayerTouch < 1200) return;
        clearTimeout(videoResumeTimer);
        videoResumeTimer = setTimeout(() => {
          if (dialog.open && player.paused && !player.ended) player.play().catch(() => {});
        }, enteringFullscreen ? 180 : 650);
      });
      player.addEventListener("stalled", () => {
        if (!player.paused) player.play().catch(() => {});
      });
      player.addEventListener("webkitbeginfullscreen", resumeAfterFullscreen);
      player.addEventListener("webkitendfullscreen", resumeAfterFullscreen);
    }
    $$("[data-close]").forEach((button) => {
      button.addEventListener("click", () => button.closest("dialog")?.close());
    });

    /* Versículos */
    $("#verseDots")?.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      const dots = $$("#verseDots button");
      showVerse(dots.indexOf(button));
      startVerses();
    });
    const stage = $("#verseStage");
    stage?.addEventListener("mouseenter", () => clearInterval(verseTimer));
    stage?.addEventListener("mouseleave", startVerses);
    stage?.addEventListener("focusin", () => clearInterval(verseTimer));
    stage?.addEventListener("focusout", startVerses);

    /* Quiz */
    $("#qOptions")?.addEventListener("click", (event) => {
      const option = event.target.closest("[data-opt]");
      if (option) answerQuiz(Number(option.dataset.opt));
    });
    $("#qAgain")?.addEventListener("click", restartQuiz);

    /* Árvore */
    $("#leaves")?.addEventListener("click", (event) => {
      const leaf = event.target.closest(".leaf-btn");
      if (leaf) openWish(Number(leaf.dataset.leaf));
    });

    /* Velas — um simples clique em "Pressione aqui". */
    const blow = $("#blow");
    blow?.addEventListener("click", blowCandles);
    blow?.addEventListener("contextmenu", (event) => event.preventDefault());

    /* Recomeçar */
    $("#again")?.addEventListener("click", () => window.location.reload());

    /* Progresso */
    const topbar = $("#topbar");
    const bar = $("#progressBar");
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar) bar.style.transform = `scaleX(${progress})`;
      topbar?.classList.toggle("scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function init() {
    paintText();
    renderTimeline();
    buildTree();
    buildTreeLights();
    buildVerseDots();
    showVerse(0);
    startVerses();
    pickQuizSet();
    renderQuiz();
    initThemes();
    observeReveals();
    bindEvents();
    initGateName();
    initSecretLetter();
    initGallery();
    initVideos();
    initLetters();
    initVoice();
    initMusic();
    initCakeSparkles();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
