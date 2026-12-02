// Supabase Edge Function: open-special-letter
// Runtime novo: export default { fetch }.
// Autenticação: feita pelo código de uso único, não por JWT.

import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" }
  });

export default {
  fetch: async (req: Request): Promise<Response> => {
    if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
    if (req.method !== "POST") return json({ error: "Método não permitido." }, 405);

    let payload: { code?: unknown };
    try {
      payload = await req.json();
    } catch {
      return json({ error: "Pedido inválido." }, 400);
    }

    if (typeof payload.code !== "string") {
      return json({ error: "Código inválido." }, 400);
    }

    const code = payload.code.trim().toUpperCase();
    if (code.length < 8 || code.length > 40) {
      return json({ error: "Código inválido ou já utilizado." }, 400);
    }

    const url = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !key) {
      return json({ error: "Serviço mal configurado." }, 500);
    }

    try {
      const res = await fetch(`${url}/rest/v1/rpc/redeem_dulcenia_code`, {
        method: "POST",
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ p_code: code })
      });

      if (!res.ok) throw new Error(`RPC ${res.status}`);

      const rows = await res.json();
      if (!Array.isArray(rows) || rows.length === 0) {
        return json({ error: "Código inválido ou já utilizado." }, 400);
      }

      return json({ title: rows[0].letter_title, body: rows[0].letter_body });
    } catch (error) {
      console.error(error);
      return json({ error: "Não foi possível abrir a carta neste momento." }, 500);
    }
  }
};
