import type { APIRoute } from "astro";
import { inquirySchema } from "../../lib/validation";

export const prerender = false;

const RECIPIENT_EMAIL = "webcodersevvy@gmail.com";

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export const POST: APIRoute = async ({ request }) => {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON payload." }, 400);
  }

  // Honeypot check: silently accept spam submissions without delivering.
  if (raw && typeof raw === "object" && "website" in raw && String((raw as { website?: unknown }).website ?? "").trim() !== "") {
    return json({ ok: true, delivered: true });
  }

  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) {
    return json({ ok: false, error: "Please check all required fields." }, 400);
  }

  const v = parsed.data;
  const subject = `Project inquiry — ${v.projectType} — ${v.name}`;
  const textBody = [
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    `Project type: ${v.projectType}`,
    `Budget: ${v.budget || "Not specified"}`,
    `White-label / Agency: ${v.whiteLabel ? "Yes" : "No"}`,
    ``,
    `Project details:`,
    v.message,
  ].join("\n");

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "webcodersevvy Portfolio <onboarding@resend.dev>",
        to: [RECIPIENT_EMAIL],
        reply_to: v.email,
        subject,
        text: textBody,
      }),
    });

    if (!res.ok) {
      return json({ ok: false, error: "Email delivery service rejected the request." }, 502);
    }
    return json({ ok: true, delivered: true, provider: "resend" });
  }

  const web3Key = process.env.WEB3FORMS_ACCESS_KEY;
  if (web3Key) {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: web3Key,
        subject,
        from_name: "webcodersevvy Portfolio",
        name: v.name,
        email: v.email,
        replyto: v.email,
        message: textBody,
      }),
    });

    if (!res.ok) {
      return json({ ok: false, error: "Email delivery service rejected the request." }, 502);
    }
    return json({ ok: true, delivered: true, provider: "web3forms" });
  }

  const formspreeUrl = process.env.FORMSPREE_ENDPOINT;
  if (formspreeUrl) {
    const res = await fetch(formspreeUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: v.name,
        email: v.email,
        _replyto: v.email,
        _subject: subject,
        projectType: v.projectType,
        budget: v.budget || "Not specified",
        whiteLabel: v.whiteLabel ? "Yes" : "No",
        message: v.message,
      }),
    });

    if (!res.ok) {
      return json({ ok: false, error: "Email delivery service rejected the request." }, 502);
    }
    return json({ ok: true, delivered: true, provider: "formspree" });
  }

  // No server-side email API key configured yet; hand off to browser AJAX relay.
  return json({ ok: true, delivered: false, mode: "client_relay" });
};
