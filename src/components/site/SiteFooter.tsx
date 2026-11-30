import type { Translation } from "@/lib/i18n";
import { BrandMark } from "@/components/book";
import { GITHUB_URL } from "@/content/site";

/** Kolophon mit Rechtslinks und Quellcode-Link. */
export function SiteFooter({ t }: { t: Translation }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-6 px-6 py-14 md:grid-cols-[9rem_minmax(0,1fr)]">
        <div className="flex items-center gap-2 font-serif text-lg font-semibold tracking-tight md:items-start">
          <BrandMark />
          Humanitas
        </div>
        <div className="max-w-[62ch]">
          <p className="text-sm text-muted-foreground">{t.footer.colophonLabel}</p>
          <p className="mt-2 font-text text-base leading-relaxed text-foreground/80">
            {t.footer.colophon}
          </p>
          <p className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span>© {new Date().getFullYear()} Humanitas</span>
            <a href="#kontakt" className="hover:text-foreground">
              {t.contact.label}
            </a>
            <a href="#impressum" className="hover:text-foreground">
              {t.legal.impressumLabel}
            </a>
            <a href="#datenschutz" className="hover:text-foreground">
              {t.legal.privacyLabel}
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="hover:text-foreground">
              {t.footer.sourceLink}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
