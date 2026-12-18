// Gurk Studio site: serves the built site in ./dist and handles the
// contact form at POST /api/contact by emailing the message to CONTACT_TO.

const MAX = { name: 100, business: 120, email: 200, need: 80, message: 4000 };

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });

const clean = (v, max) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

async function handleContact(request, env) {
  if (request.method !== "POST") return json({ ok: false, error: "method" }, 405);

  // Only accept posts from our own pages.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return json({ ok: false, error: "origin" }, 403);
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: "bad_json" }, 400);
  }

  // Honeypot: real people never fill this hidden field.
  if (data.website) return json({ ok: true });

  const name = clean(data.name, MAX.name);
  const business = clean(data.business, MAX.business);
  const email = clean(data.email, MAX.email);
  const need = clean(data.need, MAX.need);
  const message = String(data.message ?? "").trim().slice(0, MAX.message);

  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    return json({ ok: false, error: "missing_fields" }, 400);
  }

  if (!env.EMAIL || !env.CONTACT_TO || !env.CONTACT_FROM) {
    console.error("Contact form not configured: set CONTACT_TO, CONTACT_FROM and the EMAIL binding");
    return json({ ok: false, error: "not_configured" }, 503);
  }

  const text = [
    `New message from the Gurk Studio website`,
    ``,
    `Name: ${name}`,
    `Business: ${business || "-"}`,
    `Email: ${email}`,
    `Looking for: ${need || "-"}`,
    ``,
    message || "(no message)",
  ].join("\n");

  try {
    await env.EMAIL.send({
      from: { email: env.CONTACT_FROM, name: "Gurk Studio website" },
      to: env.CONTACT_TO,
      replyTo: email,
      subject: `Website enquiry: ${business || name}`,
      text,
    });
  } catch (err) {
    console.error("Contact email failed", err && (err.code || err.message));
    return json({ ok: false, error: "send_failed" }, 502);
  }

  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") return handleContact(request, env);
    return env.ASSETS.fetch(request);
  },
};
