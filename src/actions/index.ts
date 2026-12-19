import { ActionError, defineAction } from "astro:actions";
import { Resend } from "resend";
import { inquirySchema } from "../lib/validation";

const DEFAULT_RECIPIENT = "webcodersevvy@gmail.com";
const DEFAULT_FROM = "webcodersevvy Portfolio <onboarding@resend.dev>";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getEnv(key: string): string | undefined {
  return process.env[key] || (import.meta.env as Record<string, string | undefined>)[key];
}

export const server = {
  contact: defineAction({
    accept: "json",
    input: inquirySchema,
    handler: async (input) => {
      // Honeypot check: silently accept spam submissions without sending email.
      if (input.website && input.website.trim().length > 0) {
        return { ok: true, id: "filtered" };
      }

      const apiKey = getEnv("RESEND_API_KEY");
      if (!apiKey) {
        throw new ActionError({
          code: "INTERNAL_SERVER_ERROR",
          message:
            "Email service is not configured yet. Please use the direct email button below.",
        });
      }

      const to = getEnv("CONTACT_TO_EMAIL") || DEFAULT_RECIPIENT;
      const from = getEnv("CONTACT_FROM_EMAIL") || DEFAULT_FROM;
      const budget = input.budget || "Not specified";
      const whiteLabel = input.whiteLabel ? "Yes" : "No";
      const subject = `Project inquiry — ${input.projectType} — ${input.name}`;

      const text = [
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        `Project type: ${input.projectType}`,
        `Budget: ${budget}`,
        `White-label / Agency: ${whiteLabel}`,
        "",
        "Project details:",
        input.message,
      ].join("\n");

      const html = `
        <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#111;max-width:600px;margin:0 auto;padding:24px;">
          <p style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#b30000;margin:0 0 8px;">New portfolio lead</p>
          <h1 style="font-size:22px;margin:0 0 20px;line-height:1.25;">${escapeHtml(input.projectType)} — ${escapeHtml(input.name)}</h1>
          <table style="width:100%;border-collapse:collapse;border-top:2px solid #000;margin-bottom:20px;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;font-weight:600;width:150px;">Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;">${escapeHtml(input.name)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;font-weight:600;">Email</td>
              <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;"><a href="mailto:${escapeHtml(input.email)}" style="color:#000;">${escapeHtml(input.email)}</a></td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;font-weight:600;">Project type</td>
              <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;">${escapeHtml(input.projectType)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;font-weight:600;">Budget</td>
              <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;">${escapeHtml(budget)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;font-weight:600;">White-label</td>
              <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;">${escapeHtml(whiteLabel)}</td>
            </tr>
          </table>
          <p style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#666;margin:0 0 8px;">Project details</p>
          <p style="white-space:pre-wrap;line-height:1.6;margin:0;padding:16px;background:#f4f4f4;border-left:2px solid #000;">${escapeHtml(input.message)}</p>
        </div>
      `.trim();

      const resend = new Resend(apiKey);
      const { data, error } = await resend.emails.send({
        from,
        to: [to],
        replyTo: input.email,
        subject,
        text,
        html,
      });

      if (error) {
        console.error("[actions.contact] Resend error:", error.name, error.message);
        throw new ActionError({
          code: "BAD_GATEWAY",
          message:
            "Could not deliver your inquiry right now. Please use the direct email button below so nothing is lost.",
        });
      }

      return { ok: true, id: data?.id ?? "" };
    },
  }),
};
