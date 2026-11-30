import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LANGUAGES, translations, type EthicsItem, type Lang } from "@/lib/i18n";
import { Chapter, Facsimile, PullQuote, RichText, Section, SourceNote } from "@/components/book";
import { ITEM_TEXT, ROMAN } from "@/components/book-constants";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { DataChart } from "@/components/site/DataChart";
import { FallacyQuiz } from "@/components/site/FallacyQuiz";
import { ContactForm } from "@/components/site/ContactForm";
import { DOCUMENT_LINKS, ETHICS_SOURCE_LINK, SOURCE_LINKS } from "@/content/links";
import { LOCALIZED_META, SITE_URL, isLang } from "@/content/site";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => ({
    lang: isLang(search.lang) ? (search.lang as Lang) : undefined,
  }),
  loaderDeps: ({ search }) => ({ lang: search.lang ?? "de" }),
  loader: ({ deps }) => ({ lang: deps.lang as Lang }),
  head: ({ loaderData }) => {
    const lang: Lang = loaderData?.lang ?? "de";
    const m = LOCALIZED_META[lang];
    const url = lang === "de" ? SITE_URL + "/" : `${SITE_URL}/?lang=${lang}`;
    const imageAbs = SITE_URL + m.image;
    return {
      meta: [
        { title: m.title },
        { name: "description", content: m.description },
        { property: "og:title", content: m.ogTitle },
        { property: "og:description", content: m.ogDescription },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:locale", content: m.ogLocale },
        { property: "og:image", content: imageAbs },
        { property: "og:image:secure_url", content: imageAbs },
        { property: "og:image:type", content: "image/png" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: m.imageAlt },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: m.ogTitle },
        { name: "twitter:description", content: m.ogDescription },
        { name: "twitter:image", content: imageAbs },
        { name: "twitter:image:alt", content: m.imageAlt },
      ],
      links: [
        { rel: "canonical", href: url },
        ...LANGUAGES.map((l) => ({
          rel: "alternate",
          hrefLang: l,
          href: l === "de" ? `${SITE_URL}/` : `${SITE_URL}/?lang=${l}`,
        })),
        { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/` },
      ],
    };
  },
  component: Index,
});

// Sektions-IDs in Nav-Reihenfolge – auch für den Scroll-Spy.
const NAV_SECTION_IDS = [
  "was-ist",
  "prinzipien",
  "wissenschaft",
  "einwaende",
  "geschichte",
  "daten",
] as const;

/** Setzt/aktualisiert ein <meta name>-Tag im <head>. */
function setMetaTag(name: string, content: string) {
  let el = document.head.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function Index() {
  // Startsprache kommt aus ?lang (Loader), damit schon das Server-HTML in der richtigen
  // Sprache ausgeliefert wird und Suchmaschinen/No-JS-Leser die Übersetzung sehen.
  const { lang: routeLang } = Route.useLoaderData();
  const [lang, setLang] = useState<Lang>(routeLang);
  const [dark, setDark] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = translations[lang];

  // Nav-Einträge einmal ableiten – Desktop-Leiste & Mobile-Panel teilen dieselbe Liste.
  const navItems = [
    { id: "was-ist", label: t.nav.idea },
    { id: "prinzipien", label: t.nav.principles },
    { id: "wissenschaft", label: t.nav.science },
    { id: "einwaende", label: t.nav.objections },
    { id: "geschichte", label: t.nav.history },
    { id: "daten", label: t.nav.data },
  ];

  // Kapitel in Lesereihenfolge – Quelle für Inhaltsverzeichnis und Randziffern.
  const chapters = [
    { id: "was-ist", label: t.idea.label },
    { id: "prinzipien", label: t.principles.label },
    { id: "wissenschaft", label: t.science.label },
    { id: "ethik", label: t.ethics.label },
    { id: "abgrenzung", label: t.distinctions.label },
    { id: "streitpunkte", label: t.disputes.label },
    { id: "geschichte", label: t.history.label },
    { id: "daten", label: t.data.label },
    { id: "glossar", label: t.glossary.label },
    { id: "weiterlesen", label: t.reading.label },
    { id: "kontakt", label: t.contact.label },
  ];
  const num = (id: string) => ROMAN[chapters.findIndex((c) => c.id === id)];

  // Menü schließen, sobald der Viewport wieder Desktop-Breite erreicht.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Escape schließt das Mobile-Menü (Tastatur-Bedienbarkeit).
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Ohne ?lang die zuletzt gewählte Sprache aus localStorage übernehmen (erst nach der
  // Hydration, damit Server- und Client-HTML übereinstimmen).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("lang");
    const saved = localStorage.getItem("lang");
    if (!q && isLang(saved) && saved !== routeLang) setLang(saved);
    setDark(document.documentElement.classList.contains("dark"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Bei Sprachwechsel im Client <html lang>, Titel, Description & URL synchron halten.
  // canonical/og/hreflang kommen serverseitig aus head() (siehe Route oben).
  useEffect(() => {
    const tr = translations[lang];
    document.documentElement.lang = lang;
    document.title = tr.meta.title;
    setMetaTag("description", tr.meta.description);
    localStorage.setItem("lang", lang);
    const url = new URL(window.location.href);
    if (lang === "de") url.searchParams.delete("lang");
    else url.searchParams.set("lang", lang);
    window.history.replaceState(null, "", url);
  }, [lang]);

  // Scroll-Spy: aktiven Abschnitt für die Navigation bestimmen.
  useEffect(() => {
    const els = NAV_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const toggleTheme = () => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Skip-to-content – per Fokus eingeblendet, bleibt für Screenreader erreichbar */}
      <a
        href="#inhalt"
        className="fixed left-4 -top-20 z-[60] bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all focus:top-4"
      >
        {t.ui.skipToContent}
      </a>

      <SiteHeader
        t={t}
        lang={lang}
        setLang={setLang}
        dark={dark}
        toggleTheme={toggleTheme}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        activeId={activeId}
        navItems={navItems}
        chapters={chapters}
      />

      <main id="inhalt">
        {/* Titelseite */}
        <section id="top" className="mx-auto max-w-6xl px-6 pb-16 pt-14 sm:pb-20 sm:pt-24">
          <div className="md:grid md:grid-cols-[9rem_minmax(0,1fr)] md:gap-x-12">
            <div aria-hidden className="hidden md:block" />
            <div>
              <p className="text-sm text-muted-foreground">{t.hero.badge}</p>
              <h1 className="mt-5 max-w-[17ch] font-serif text-[2.6rem] font-medium leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
                <RichText segments={t.hero.title} em="" />
              </h1>
              <p className="prose-text mt-8 max-w-[48ch] text-[1.3rem] text-foreground/85">
                {t.hero.subtitle}
              </p>
              <p className="mt-8 text-sm text-muted-foreground">{t.hero.byline}</p>
            </div>
          </div>

          <nav
            aria-label={t.ui.contents}
            className="mt-16 border-t border-border pt-8 md:grid md:grid-cols-[9rem_minmax(0,1fr)] md:gap-x-12"
          >
            <p className="mb-5 text-sm text-muted-foreground md:pt-1">{t.ui.contents}</p>
            <ol className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {chapters.map((c, i) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className="group flex items-baseline gap-3 py-1.5">
                    <span className="w-8 shrink-0 font-serif text-sm text-gold tabular-nums">
                      {ROMAN[i]}
                    </span>
                    <span className="font-text text-lg decoration-foreground/40 underline-offset-4 group-hover:underline">
                      {c.label}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </section>

        {/* Die Idee */}
        <Chapter id="was-ist" num={num("was-ist")} label={t.idea.label} heading={t.idea.heading}>
          <div className="prose-text mt-6 max-w-[62ch]">
            <p className="text-[1.3rem] leading-relaxed">
              <RichText segments={t.idea.lead} em="" />
            </p>
            <p className="text-foreground/85">{t.idea.body}</p>
            {t.foundation.cards.map((b) => (
              <p key={b.k} className="text-foreground/85">
                <span className="font-semibold text-foreground">{b.k}.</span> {b.v}
              </p>
            ))}
          </div>
          <PullQuote {...t.quotes[0]} />
        </Chapter>

        {/* Prinzipien */}
        <Chapter
          id="prinzipien"
          num={num("prinzipien")}
          label={t.principles.label}
          heading={t.principles.heading}
          intro={t.principles.intro}
        >
          <ol className="mt-10 max-w-[62ch] space-y-10">
            {t.principles.items.map((p, i) => (
              <li key={p.title} id={`principle-${i}`} className="scroll-mt-24">
                <h3 className="font-serif text-xl font-medium">
                  <span className="tabular-nums text-muted-foreground">{i + 1}.</span> {p.title}
                </h3>
                <p className="prose-text mt-2">{p.text}</p>
              </li>
            ))}
          </ol>
        </Chapter>

        {/* Wissenschaft */}
        <Chapter
          id="wissenschaft"
          num={num("wissenschaft")}
          label={t.science.label}
          heading={t.science.heading}
          intro={t.science.intro}
        >
          <ol className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {t.science.items.map((item, i) => (
              <li
                key={item.title}
                id={`science-${i}`}
                className="scroll-mt-24 border-t border-border pt-4"
              >
                <h3 className="font-serif text-xl font-medium">
                  <span className="mr-2 text-muted-foreground tabular-nums">{i + 1}.</span>
                  {item.title}
                </h3>
                <p className={ITEM_TEXT}>{item.text}</p>
              </li>
            ))}
          </ol>
          <SourceNote label={t.ui.sourceLabel} text={t.science.source} />
          <Section id="quiz" title={t.quiz.heading} intro={t.quiz.intro}>
            <FallacyQuiz quiz={t.quiz} />
          </Section>
          <PullQuote {...t.quotes[1]} />
        </Chapter>

        {/* Ethik */}
        <Chapter
          id="ethik"
          num={num("ethik")}
          label={t.ethics.label}
          heading={t.ethics.heading}
          intro={t.ethics.intro}
        >
          <div className="mt-10 max-w-[62ch] space-y-10">
            {t.ethics.items.map((item: EthicsItem, i: number) => (
              <div key={item.title}>
                <h3 className="font-serif text-xl font-medium">
                  <span className="mr-2 text-muted-foreground tabular-nums">{i + 1}.</span>
                  {item.title}
                </h3>
                <p className="prose-text mt-2">{item.text}</p>
                <p className="mt-3 border-l border-foreground/25 pl-4 font-text text-base italic leading-relaxed text-foreground/75">
                  {item.example}
                </p>
              </div>
            ))}
          </div>
          <SourceNote
            label={t.ui.sourceLabel}
            text={t.ethics.source}
            linkUrl={ETHICS_SOURCE_LINK.url}
            linkLabel={t.ui.sourceLinkLabel}
          />
        </Chapter>

        {/* Abgrenzung */}
        <Chapter
          id="abgrenzung"
          num={num("abgrenzung")}
          label={t.distinctions.label}
          heading={t.distinctions.heading}
          intro={t.distinctions.intro}
        >
          <p className="prose-text mt-8 max-w-[62ch] border-l border-foreground/25 pl-6">
            <span className="font-semibold">{t.distinctions.affirmLabel}:</span>{" "}
            {t.distinctions.affirmText}
          </p>
          <dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {t.distinctions.items.map((item) => (
              <div key={item.title} className="border-t border-border pt-4">
                <dt className="font-serif text-xl font-medium">
                  <span aria-hidden className="mr-2 text-muted-foreground">
                    ≠
                  </span>
                  {item.title}
                </dt>
                <dd className={ITEM_TEXT}>{item.text}</dd>
              </div>
            ))}
          </dl>
        </Chapter>

        {/* Was strittig ist */}
        <Chapter
          id="streitpunkte"
          num={num("streitpunkte")}
          label={t.disputes.label}
          heading={t.disputes.heading}
          intro={t.disputes.intro}
        >
          <div className="mt-10 max-w-[62ch] space-y-10">
            {t.disputes.items.map((item) => (
              <div key={item.title}>
                <h3 className="font-serif text-xl font-medium">{item.title}</h3>
                <p className="prose-text mt-2">{item.text}</p>
              </div>
            ))}
          </div>
          {/* Früherer Anker der FAQ, damit alte Links weiter funktionieren. */}
          <span id="faq" className="block scroll-mt-24" aria-hidden="true" />
          <Section id="einwaende" title={t.objections.heading} intro={t.objections.intro}>
            <div className="mt-10 max-w-[62ch] space-y-10">
              {t.objections.items.map((item) => (
                <div key={item.claim}>
                  <h4 className="font-serif text-xl font-medium italic">{item.claim}</h4>
                  <p className="prose-text mt-2">{item.answer}</p>
                  {item.source && (
                    <p className="mt-2 text-sm text-muted-foreground">{item.source}</p>
                  )}
                </div>
              ))}
            </div>
          </Section>
          <PullQuote {...t.quotes[2]} />
        </Chapter>

        {/* Geschichte / Zeittafel */}
        <Chapter
          id="geschichte"
          num={num("geschichte")}
          label={t.history.label}
          heading={t.history.heading}
          intro={t.history.intro}
        >
          <ol className="mt-10 max-w-[70ch] border-b border-border">
            {t.history.items.map((item) => (
              <li
                key={item.title}
                className="grid gap-x-6 border-t border-border py-5 sm:grid-cols-[8rem_minmax(0,1fr)]"
              >
                <p className="font-serif text-base text-muted-foreground tabular-nums sm:pt-0.5">
                  {item.year}
                </p>
                <div>
                  <h3 className="font-serif text-xl font-medium">{item.title}</h3>
                  <p className={ITEM_TEXT}>{item.text}</p>
                  {item.figure && <Facsimile {...item.figure} />}
                </div>
              </li>
            ))}
          </ol>
          <Section id="dokumente" title={t.documents.heading} intro={t.documents.intro}>
            <ul className="mt-10 max-w-[70ch] border-b border-border">
              {t.documents.items.map((item, i) => (
                <li
                  key={DOCUMENT_LINKS[i].name}
                  className="grid gap-x-6 border-t border-border py-5 sm:grid-cols-[8rem_minmax(0,1fr)]"
                >
                  <p className="font-serif text-base text-muted-foreground tabular-nums sm:pt-0.5">
                    {DOCUMENT_LINKS[i].year}
                  </p>
                  <div>
                    <a
                      href={DOCUMENT_LINKS[i].url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-serif text-xl font-medium underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground"
                    >
                      {item.name ?? DOCUMENT_LINKS[i].name} ↗
                    </a>
                    <p className={ITEM_TEXT}>{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Section>
        </Chapter>

        {/* Daten & Fakten */}
        <Chapter
          id="daten"
          num={num("daten")}
          label={t.data.label}
          heading={t.data.heading}
          intro={t.data.intro}
        >
          <p className="prose-text mt-5 max-w-[62ch] text-foreground/85">{t.data.worldNote}</p>
          <div className="mt-10 max-w-3xl">
            <DataChart
              regions={t.data.regions}
              caption={t.data.chartCaption}
              source={t.data.chartSource}
              chooseYear={t.data.chooseYear}
              changeLabel={t.data.changeLabel}
              regionLabel={t.data.regionLabel}
              unit={t.data.unit}
            />
          </div>
        </Chapter>

        {/* Glossar */}
        <Chapter
          id="glossar"
          num={num("glossar")}
          label={t.glossary.label}
          heading={t.glossary.heading}
          intro={t.glossary.intro}
        >
          <dl className="mt-10 grid gap-x-12 gap-y-6 sm:grid-cols-2">
            {t.glossary.items.map((item) => (
              <div key={item.term} className="border-t border-border pt-4">
                <dt className="font-serif text-lg font-medium">{item.term}</dt>
                <dd className={ITEM_TEXT}>{item.def}</dd>
              </div>
            ))}
          </dl>
        </Chapter>

        {/* Weiterlesen */}
        <Chapter
          id="weiterlesen"
          num={num("weiterlesen")}
          label={t.reading.label}
          heading={t.reading.heading}
          intro={t.reading.intro}
        >
          <ul className="mt-10 max-w-[70ch] border-b border-border">
            {t.reading.items.map((b) => (
              <li key={b.author + b.title} className="border-t border-border py-5">
                <p className="font-text text-lg leading-snug">
                  {b.author}: <cite className="font-medium">{b.title}</cite> ({b.year})
                </p>
                <p className={ITEM_TEXT}>{b.note}</p>
              </li>
            ))}
          </ul>
          <Section id="quellen" title={t.sources.heading} intro={t.sources.intro}>
            <ul className="mt-10 max-w-[70ch] border-b border-border">
              {t.sources.items.map((item, i) => (
                <li key={SOURCE_LINKS[i].name} className="border-t border-border py-5">
                  <a
                    href={SOURCE_LINKS[i].url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-serif text-xl font-medium underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground"
                  >
                    {item.name ?? SOURCE_LINKS[i].name} ↗
                  </a>
                  <p className={ITEM_TEXT}>{item.desc}</p>
                </li>
              ))}
            </ul>
          </Section>
        </Chapter>

        {/* Kontakt */}
        <Chapter
          id="kontakt"
          num={num("kontakt")}
          label={t.contact.label}
          heading={t.contact.heading}
          intro={t.contact.intro}
        >
          <ContactForm c={t.contact} />
        </Chapter>

        {/* Impressum */}
        <Chapter id="impressum" label={t.legal.impressumLabel} heading={t.legal.impressum.heading}>
          <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
            {t.legal.disclaimer}
          </p>
          <div className="mt-8 space-y-6">
            {t.legal.impressum.blocks.map((b) => (
              <div key={b.title}>
                <p className="text-sm font-medium text-foreground">{b.title}</p>
                {b.lines.map((line) => (
                  <p key={line} className="text-sm leading-relaxed text-muted-foreground">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </Chapter>

        {/* Datenschutz */}
        <Chapter id="datenschutz" label={t.legal.privacyLabel} heading={t.legal.privacy.heading}>
          <p className="mt-2 text-xs text-muted-foreground">{t.legal.privacy.updated}</p>
          <div className="mt-8 max-w-[70ch] space-y-6">
            {t.legal.privacy.blocks.map((b) => (
              <div key={b.title}>
                <p className="text-sm font-medium text-foreground">{b.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{b.body}</p>
              </div>
            ))}
          </div>
        </Chapter>
      </main>

      <SiteFooter t={t} />
    </div>
  );
}
