import { Menu, Moon, Sun, X } from "lucide-react";
import { LANGUAGES, LANGUAGE_LABELS, type Lang, type Translation } from "@/lib/i18n";
import { BrandMark } from "@/components/book";
import { ROMAN } from "@/components/book-constants";

/** Kopfzeile mit Navigation, Sprachumschalter, Theme-Toggle und Mobile-Menü. */
export function SiteHeader({
  t,
  lang,
  setLang,
  dark,
  toggleTheme,
  menuOpen,
  setMenuOpen,
  activeId,
  navItems,
  chapters,
}: {
  t: Translation;
  lang: Lang;
  setLang: (l: Lang) => void;
  dark: boolean;
  toggleTheme: () => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean | ((prev: boolean) => boolean)) => void;
  activeId: string;
  navItems: { id: string; label: string }[];
  chapters: { id: string; label: string }[];
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2 font-serif text-lg font-semibold tracking-tight sm:gap-2.5"
        >
          <BrandMark />
          <span>Humanitas</span>
        </a>
        <div className="flex items-center gap-4 lg:gap-7">
          <nav className="hidden gap-6 text-sm lg:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeId === item.id ? "true" : undefined}
                className={`underline underline-offset-[6px] transition-colors ${
                  activeId === item.id
                    ? "text-foreground decoration-foreground/60"
                    : "text-muted-foreground decoration-transparent hover:text-foreground"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Sprachumschalter */}
          <div
            className="flex items-center gap-2.5 text-xs"
            role="group"
            aria-label={t.ui.toggleLanguage}
          >
            {LANGUAGES.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={l === lang}
                className={`underline underline-offset-4 transition-colors ${
                  l === lang
                    ? "font-semibold text-foreground decoration-foreground/60"
                    : "text-muted-foreground decoration-transparent hover:text-foreground"
                }`}
              >
                {LANGUAGE_LABELS[l]}
              </button>
            ))}
          </div>

          {/* Theme-Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.ui.toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
          >
            {dark ? (
              <Sun className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>

          {/* Mobile-Menü-Button (nur unter lg sichtbar) */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? t.ui.menuClose : t.ui.menuOpen}
            className="inline-flex h-8 w-8 items-center justify-center text-foreground lg:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile-Nav-Panel: das Inhaltsverzeichnis */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          className="max-h-[70vh] overflow-y-auto border-t border-border bg-background lg:hidden"
          aria-label={t.ui.navLabel}
        >
          <ol className="mx-auto flex max-w-6xl flex-col px-6 py-3">
            {chapters.map((c, i) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline gap-3 py-2 text-foreground"
                >
                  <span className="w-8 shrink-0 font-serif text-sm text-gold tabular-nums">
                    {ROMAN[i]}
                  </span>
                  <span className="font-text text-base">{c.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </header>
  );
}
