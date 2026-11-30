import { useState, type FormEvent } from "react";
import type { Translation } from "@/lib/i18n";
import { CONTACT_ACCESS_KEY } from "@/content/site";

export function ContactForm({ c }: { c: Translation["contact"] }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const configured = !CONTACT_ACCESS_KEY.startsWith("DEIN-");
  const field =
    "w-full border border-border bg-background px-4 py-3 font-text text-base text-foreground outline-none transition-colors focus:border-foreground/50";

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!configured) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", CONTACT_ACCESS_KEY);
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="mt-10 max-w-xl space-y-4">
      <input
        type="text"
        name="name"
        required
        aria-label={c.nameLabel}
        placeholder={c.nameLabel}
        className={field}
      />
      <input
        type="email"
        name="email"
        required
        aria-label={c.emailLabel}
        placeholder={c.emailLabel}
        className={field}
      />
      <textarea
        name="message"
        required
        rows={5}
        aria-label={c.messageLabel}
        placeholder={c.messageLabel}
        className={field}
      />
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
      />
      {/* Web3Forms-Metafelder: bessere Zustellbarkeit & erkennbarer Betreff.
          replyto wird von Web3Forms automatisch aus dem email-Feld gesetzt. */}
      <input
        type="hidden"
        name="subject"
        value="Neue Nachricht über das Humanitas-Kontaktformular"
      />
      <input type="hidden" name="from_name" value="Humanitas Kontaktformular" />
      <label className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
        <input type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-primary" />
        <span>{c.consent}</span>
      </label>
      <button
        type="submit"
        disabled={status === "sending" || !configured}
        className="inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {status === "sending" ? c.sending : c.submit}
      </button>
      {status === "success" && (
        <p role="status" className="text-sm font-medium text-primary">
          {c.success}
        </p>
      )}
      {status === "error" && (
        <p role="status" className="text-sm font-medium text-destructive">
          {c.error}
        </p>
      )}
      {!configured && <p className="text-xs text-muted-foreground">{c.notConfigured}</p>}
    </form>
  );
}
