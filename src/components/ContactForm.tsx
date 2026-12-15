import { createSignal, For } from "solid-js";
import type { Inquiry } from "../lib/validation";

// Runtime checks mirror inquirySchema in src/lib/validation.ts (Zod, server/source
// of truth). Hand-rolled here so the island ships zero Zod client JS (~80KB saved).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: Fields): Record<string, string> {
  const errs: Record<string, string> = {};
  if (v.name.trim().length < 2) errs.name = "Name is required";
  if (!EMAIL_RE.test(v.email.trim())) errs.email = "Valid email is required";
  if (!v.projectType) errs.projectType = "Project type is required";
  if (v.message.trim().length < 10) errs.message = "Tell us a little more (10+ characters)";
  return errs;
}

const CONTACT_EMAIL = "webcodersevvy@gmail.com";
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const projectTypes = [
  "Shopify Theme Development",
  "Headless Commerce",
  "Webflow / Framer",
  "Frontend Development",
  "Performance Optimization",
  "White-label / Agency",
  "Something else",
];

const budgets = ["Under $2k", "$2–5k", "$5–10k", "$10k+", "Not sure yet"];

type Fields = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
  whiteLabel: boolean;
  website: string;
};

const empty: Fields = {
  name: "",
  email: "",
  projectType: "",
  budget: "",
  message: "",
  whiteLabel: false,
  website: "",
};

function buildMailto(v: Inquiry) {
  const subject = `Project inquiry — ${v.projectType} — ${v.name}`;
  const body = [
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    `Project type: ${v.projectType}`,
    `Budget: ${v.budget || "—"}`,
    `White-label: ${v.whiteLabel ? "Yes" : "No"}`,
    ``,
    v.message,
  ].join("\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  const [values, setValues] = createSignal<Fields>({ ...empty });
  const [errors, setErrors] = createSignal<Record<string, string>>({});
  const [submitting, setSubmitting] = createSignal(false);
  const [submitError, setSubmitError] = createSignal("");
  const [sentName, setSentName] = createSignal("");
  const [sent, setSent] = createSignal(false);
  const [mailto, setMailto] = createSignal("");

  const set = (k: keyof Fields) => (e: Event) => {
    const t = e.currentTarget as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    const v = t instanceof HTMLInputElement && t.type === "checkbox" ? t.checked : t.value;
    setValues((prev) => ({ ...prev, [k]: v }));
    setErrors((prev) => {
      if (!(k in prev)) return prev;
      const next = { ...prev };
      delete next[k];
      return next;
    });
  };

  const onSubmit = async (e: Event) => {
    e.preventDefault();
    if (submitting()) return;

    const errs = validate(values());
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setSent(false);
      document.getElementById("form-errors")?.focus();
      return;
    }

    const v = {
      name: values().name.trim(),
      email: values().email.trim(),
      projectType: values().projectType.trim(),
      budget: values().budget.trim(),
      message: values().message.trim(),
      whiteLabel: values().whiteLabel,
      website: values().website,
    } satisfies Inquiry;

    const mailtoHref = buildMailto(v);
    setMailto(mailtoHref);
    setErrors({});
    setSubmitError("");
    setSubmitting(true);

    try {
      const apiRes = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(v),
      });
      const apiData = (await apiRes.json().catch(() => ({}))) as {
        ok?: boolean;
        delivered?: boolean;
        mode?: string;
        error?: string;
      };

      if (!apiRes.ok) {
        throw new Error(apiData.error || "Unable to submit inquiry.");
      }

      if (apiData.mode === "client_relay") {
        const params = new URLSearchParams({
          name: v.name,
          email: v.email,
          _replyto: v.email,
          _subject: `Project inquiry — ${v.projectType} — ${v.name}`,
          _template: "table",
          _captcha: "false",
          project_type: v.projectType,
          budget: v.budget || "Not specified",
          white_label: v.whiteLabel ? "Yes" : "No",
          message: v.message,
          _honey: v.website,
        });

        // URLSearchParams avoids a slow CORS OPTIONS preflight; keepalive ensures
        // delivery finishes even if the visitor closes the tab after Thank You.
        const relayPromise = fetch(FORMSUBMIT_AJAX_URL, {
          method: "POST",
          keepalive: true,
          credentials: "omit",
          headers: { Accept: "application/json" },
          body: params,
        }).then(async (relayRes) => {
          const relayData = (await relayRes.json().catch(() => ({}))) as {
            success?: boolean | string;
            message?: string;
          };
          const ok = relayData.success === true || relayData.success === "true";
          if (!relayRes.ok || !ok) {
            throw new Error(
              relayData.message ||
                "Direct delivery could not complete right now. Use the direct email button below so nothing is lost.",
            );
          }
          return "delivered" as const;
        });

        // Catch immediate blocks (offline / adblocker) within 150ms; otherwise
        // show Thank You right away so clients never wait on third-party mail queues.
        const status = await Promise.race([
          relayPromise,
          new Promise<"queued">((resolve) => setTimeout(() => resolve("queued"), 150)),
        ]);

        if (status === "queued") {
          relayPromise.catch(() => {});
        }
      }

      setSentName(v.name);
      setSent(true);
      setValues({ ...empty });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Something went wrong sending your message. You can still send via email below.";
      setSubmitError(msg);
      document.getElementById("form-submit-error")?.focus();
    } finally {
      setSubmitting(false);
    }
  };

  const err = (k: string) => errors()[k];

  return (
    <div>
      {sent() ? (
        <div class="fsent" role="status">
          <p class="meta">Thank you</p>
          <h2 class="font-display thanks-h">Thank you, {sentName()}.</h2>
          <p>
            Your project details have been sent directly to{" "}
            <strong>{CONTACT_EMAIL}</strong>. I appreciate you reaching out
            and will reply personally within one business day.
          </p>
          <button
            type="button"
            class="btn btn-ghost"
            onClick={() => {
              setSent(false);
              setSentName("");
              setSubmitError("");
              setValues({ ...empty });
            }}
          >
            Send another inquiry
          </button>
        </div>
      ) : (
        <form novalidate onSubmit={onSubmit} aria-describedby="form-note">
          <p id="form-note" class="meta fnote">
            All fields marked * are required. Delivered directly to {CONTACT_EMAIL}.
          </p>
          {Object.keys(errors()).length > 0 && (
            <div id="form-errors" class="fsum" role="alert" tabindex="-1">
              <p class="meta">Please fix {Object.keys(errors()).length} field(s):</p>
              <ul>
                <For each={Object.entries(errors())}>
                  {([k, msg]) => (
                    <li>
                      <a href={`#f-${k}`}>{msg}</a>
                    </li>
                  )}
                </For>
              </ul>
            </div>
          )}

          {submitError() && (
            <div id="form-submit-error" class="fsum" role="alert" tabindex="-1">
              <p class="meta">Delivery issue</p>
              <p>{submitError()}</p>
              {mailto() && (
                <p class="fallback-row">
                  <a class="btn btn-ghost" href={mailto()}>
                    Send via email app instead <span aria-hidden="true">→</span>
                  </a>
                </p>
              )}
            </div>
          )}

          <div class="hp-field" aria-hidden="true">
            <label for="f-website">Website</label>
            <input
              id="f-website"
              name="website"
              type="text"
              tabindex="-1"
              autocomplete="off"
              value={values().website}
              onInput={set("website")}
            />
          </div>

          <div class="fgrid">
            <div class="field">
              <label for="f-name">Name *</label>
              <input
                id="f-name"
                name="name"
                type="text"
                autocomplete="name"
                value={values().name}
                onInput={set("name")}
                aria-invalid={Boolean(err("name"))}
                aria-describedby={err("name") ? "f-name-err" : undefined}
              />
              {err("name") && (
                <p id="f-name-err" class="ferr">
                  {err("name")}
                </p>
              )}
            </div>
            <div class="field">
              <label for="f-email">Email *</label>
              <input
                id="f-email"
                name="email"
                type="email"
                autocomplete="email"
                value={values().email}
                onInput={set("email")}
                aria-invalid={Boolean(err("email"))}
                aria-describedby={err("email") ? "f-email-err" : undefined}
              />
              {err("email") && (
                <p id="f-email-err" class="ferr">
                  {err("email")}
                </p>
              )}
            </div>
            <div class="field">
              <label for="f-projectType">Project type *</label>
              <select
                id="f-projectType"
                name="projectType"
                value={values().projectType}
                onChange={set("projectType")}
                aria-invalid={Boolean(err("projectType"))}
                aria-describedby={err("projectType") ? "f-projectType-err" : undefined}
              >
                <option value="">Select…</option>
                <For each={projectTypes}>{(t) => <option value={t}>{t}</option>}</For>
              </select>
              {err("projectType") && (
                <p id="f-projectType-err" class="ferr">
                  {err("projectType")}
                </p>
              )}
            </div>
            <div class="field">
              <label for="f-budget">Budget range</label>
              <select id="f-budget" name="budget" value={values().budget} onChange={set("budget")}>
                <option value="">Select…</option>
                <For each={budgets}>{(b) => <option value={b}>{b}</option>}</For>
              </select>
            </div>
          </div>

          <div class="field">
            <label for="f-message">Project details *</label>
            <textarea
              id="f-message"
              name="message"
              rows="6"
              value={values().message}
              onInput={set("message")}
              aria-invalid={Boolean(err("message"))}
              aria-describedby={err("message") ? "f-message-err" : "f-message-hint"}
            />
            {!err("message") && (
              <p id="f-message-hint" class="fhint">
                Goals, timeline, links, and what success looks like. 10+ characters.
              </p>
            )}
            {err("message") && (
              <p id="f-message-err" class="ferr">
                {err("message")}
              </p>
            )}
          </div>

          <div class="check">
            <input
              id="f-whiteLabel"
              name="whiteLabel"
              type="checkbox"
              checked={values().whiteLabel}
              onChange={set("whiteLabel")}
            />
            <label for="f-whiteLabel">This is a white-label / agency inquiry</label>
          </div>

          <button class="btn" type="submit" disabled={submitting()} aria-busy={submitting()}>
            {submitting() ? "Sending inquiry…" : "Send inquiry"}{" "}
            <span aria-hidden="true">→</span>
          </button>
        </form>
      )}
    </div>
  );
}
