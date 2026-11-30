// Quellenregister: jede Quelle, auf die sich die Seite stützt, mit eindeutiger ID und Prüfstatus.
//
// Status:
//  - "verified": in diesem Audit gegen die Primärquelle geprüft (Beleg im Feld `note`).
//  - "partially-verified": Link oder Eckdaten geprüft, der Wortlaut bzw. Inhalt nicht im Original.
//  - "unverified": noch nicht geprüft.
// `checkedOn` ist das Datum der letzten Prüfung (ISO), sonst null.
// Ausführlich: docs/audit/HUMANITAS_AUDIT.md.

export type SourceStatus = "verified" | "partially-verified" | "unverified";
export type SourceType = "dataset" | "document" | "book" | "essay" | "organisation" | "image";

export interface Source {
  id: string;
  author: string;
  title: string;
  year: string;
  url: string | null;
  type: SourceType;
  status: SourceStatus;
  checkedOn: string | null;
  note: string;
}

export const SOURCES = [
  // Daten
  {
    id: "pew-2025-global-religious-change",
    author: "Pew Research Center",
    title: "How the Global Religious Landscape Changed From 2010 to 2020",
    year: "2025",
    url: "https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/",
    type: "dataset",
    status: "verified",
    checkedOn: "2026-11-30",
    note: "Alle sechs Diagrammwerte gegen Appendix B (Religious composition table) geprüft; China-Methodik gegen Appendix A (CGSS 2010/2018, zongjiao). 1,9 Mrd. und 24,2 % weltweit laut Bericht und Tabelle.",
  },
  // Schlüsseldokumente
  {
    id: "humanist-manifesto-1",
    author: "American Humanist Association",
    title: "Humanist Manifesto I",
    year: "1933",
    url: "https://americanhumanist.org/humanism/humanist-manifesto-i/",
    type: "document",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Link erreichbar (HTTP 200). Jahr 1933 nach AHA.",
  },
  {
    id: "humanist-manifesto-2",
    author: "American Humanist Association",
    title: "Humanist Manifesto II",
    year: "1973",
    url: "https://americanhumanist.org/humanism/humanist-manifesto-ii/",
    type: "document",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Link erreichbar (HTTP 200).",
  },
  {
    id: "humanist-manifesto-3",
    author: "American Humanist Association",
    title: "Humanist Manifesto III",
    year: "2003",
    url: "https://americanhumanist.org/humanism/humanist-manifesto-iii/",
    type: "document",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Alter Link lieferte 404 und wurde ersetzt; neue Seite erreichbar, Titel stimmt.",
  },
  {
    id: "amsterdam-declaration",
    author: "Humanists International",
    title: "The Amsterdam Declaration",
    year: "1952 · 2002 · 2022",
    url: "https://humanists.international/what-is-humanism/the-amsterdam-declaration/",
    type: "document",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Link erreichbar. Fassungen 1952, 2002 und 2022 laut Seite der Humanists International. Wortlaut des Zitats: siehe Eintrag amsterdam-declaration-2002-text.",
  },
  {
    id: "amsterdam-declaration-2002-text",
    author: "International Humanist and Ethical Union (heute Humanists International)",
    title: "Amsterdam Declaration 2002",
    year: "2002",
    url: "https://humanists.international/policy/amsterdam-declaration-2002",
    type: "document",
    status: "verified",
    checkedOn: "2026-11-30",
    note: "Zitat auf der Seite wortgleich mit dem ersten Grundsatz („Humanism is ethical. …“). Die Fassung von 2002 nummeriert ihre Grundsätze nicht; „Art. 1“ war ungenau und heißt jetzt „erster Grundsatz“. Die Seite der Humanists International ordnet 2002 als Fassung bis 2022 ein.",
  },
  {
    id: "udhr-1948",
    author: "Vereinte Nationen",
    title: "Allgemeine Erklärung der Menschenrechte",
    year: "1948",
    url: "https://www.un.org/en/about-us/universal-declaration-of-human-rights",
    type: "document",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "un.org antwortet automatisierten Abrufen mit 403 (Bot-Schutz); Link im Browser nicht erneut geöffnet.",
  },
  // Organisationen
  {
    id: "org-humanists-international",
    author: "Humanists International",
    title: "Humanists International",
    year: "1952",
    url: "https://humanists.international",
    type: "organisation",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Link erreichbar.",
  },
  {
    id: "org-aha",
    author: "American Humanist Association",
    title: "American Humanist Association",
    year: "1941",
    url: "https://americanhumanist.org",
    type: "organisation",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Link erreichbar.",
  },
  {
    id: "org-gbs",
    author: "Giordano-Bruno-Stiftung",
    title: "Giordano-Bruno-Stiftung",
    year: "2004",
    url: "https://www.giordano-bruno-stiftung.de",
    type: "organisation",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Die Adresse ohne www antwortete nicht; auf www umgestellt (HTTP 200).",
  },
  {
    id: "org-pew-religion",
    author: "Pew Research Center",
    title: "Pew Research Center – Religion",
    year: "",
    url: "https://www.pewresearch.org/religion/",
    type: "organisation",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Link erreichbar.",
  },
  // Zitate und Fachliteratur
  {
    id: "popper-logik-der-forschung",
    author: "Karl Popper",
    title: "Logik der Forschung",
    year: "1935",
    url: null,
    type: "book",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Katalog Open Library: Logik der Forschung, 1935. Erschienen Ende 1934 bei Springer, Wien, Impressum 1935 (Fachwissen). Nur das Abgrenzungskriterium wird Popper zugeschrieben; Inhalt nicht am Original geprüft.",
  },
  {
    id: "singer-animal-liberation",
    author: "Peter Singer",
    title: "Animal Liberation",
    year: "1975",
    url: null,
    type: "book",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Katalog Open Library: Animal Liberation, 1975. Darstellung auf das Prinzip der gleichen Berücksichtigung von Interessen korrigiert (Singer argumentiert nicht mit gleichen Rechten); Inhalt aus Fachwissen, nicht am Buch geprüft.",
  },
  {
    id: "sagan-brocas-brain",
    author: "Carl Sagan",
    title: "Broca's Brain („Can We Know the Universe?“)",
    year: "1979",
    url: null,
    type: "essay",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Sekundärquellen (Zitatsammlungen) führen den Satz „Science is a way of thinking much more than it is a body of knowledge“ auf Broca's Brain (1979/1986), S. 15, zurück; Wortlaut und Seite variieren je nach Quelle. Am Buch selbst nicht bestätigt.",
  },
  {
    id: "russell-triumph-of-stupidity",
    author: "Bertrand Russell",
    title: "The Triumph of Stupidity",
    year: "1933",
    url: null,
    type: "essay",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Der Satz „The fundamental cause of the trouble is that in the modern world the stupid are cocksure while the intelligent are full of doubt“ steht wortgleich auf russell-j.com (Transkription, Quelle: Mortals and Others, Bd. 2, S. 28). Erstveröffentlichung 10.05.1933 (New York American). Am Buch selbst nicht gelesen.",
  },
  {
    id: "schmidt-salomon-2009",
    author: "Michael Schmidt-Salomon",
    title: "Jenseits von Gut und Böse. Warum wir ohne Moral die besseren Menschen sind",
    year: "2009",
    url: null,
    type: "book",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Titel „Jenseits von Gut und Böse“, Autor und Jahr 2009 im Katalog Open Library bestätigt (deutschsprachig). Der volle Untertitel wurde dort nicht angezeigt.",
  },
  {
    id: "sloterdijk-menschenpark",
    author: "Peter Sloterdijk",
    title: "Regeln für den Menschenpark",
    year: "1999",
    url: null,
    type: "essay",
    status: "partially-verified",
    checkedOn: null,
    note: "Darstellung korrigiert: Feuilleton-Debatte, in der Sloterdijk Habermas in einem offenen Brief angriff (Die Zeit, September 1999). Aus Fachwissen, nicht im Archiv geprüft.",
  },
  // Leseliste
  {
    id: "read-sagan-demon-haunted-world",
    author: "Carl Sagan",
    title: "The Demon-Haunted World (dt. Der Drache in meiner Garage)",
    year: "1995",
    url: null,
    type: "book",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Titel und Jahr 1995 im Katalog Open Library bestätigt (Ausgaben u. a. italienisch, spanisch). Deutscher Titel nicht katalogisiert geprüft.",
  },
  {
    id: "read-pinker-enlightenment-now",
    author: "Steven Pinker",
    title: "Enlightenment Now (dt. Aufklärung jetzt)",
    year: "2018",
    url: null,
    type: "book",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Bibliografische Angaben (Titel, Autor, Jahr) im Katalog Open Library bestätigt; Inhalt nicht am Buch gelesen.",
  },
  {
    id: "read-russell-why-not-christian",
    author: "Bertrand Russell",
    title: "Why I Am Not a Christian (dt. Warum ich kein Christ bin)",
    year: "1927",
    url: null,
    type: "essay",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Titel und Jahr 1927 im Katalog Open Library bestätigt (englisch und deutsch). Inhalt nicht neu gelesen.",
  },
  {
    id: "read-nussbaum-not-for-profit",
    author: "Martha Nussbaum",
    title: "Not for Profit (dt. Nicht für den Profit!)",
    year: "2010",
    url: null,
    type: "book",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Bibliografische Angaben (Titel, Autor, Jahr) im Katalog Open Library bestätigt; Inhalt nicht am Buch gelesen.",
  },
  {
    id: "read-grayling-good-book",
    author: "A. C. Grayling",
    title: "The Good Book (UK-Untertitel: A Secular Bible; US: A Humanist Bible)",
    year: "2011",
    url: null,
    type: "book",
    status: "partially-verified",
    checkedOn: "2026-11-30",
    note: "Katalog Open Library: „The Good Book – A Humanist Bible“ (2011). Der britische Untertitel „A Secular Bible“ wurde dort nicht gefunden; deshalb steht auf der Seite nur „The Good Book“. Ein deutscher Titel ließ sich nicht belegen.",
  },
  {
    id: "read-harari-sapiens",
    author: "Yuval Noah Harari",
    title: "Sapiens (dt. Eine kurze Geschichte der Menschheit)",
    year: "2011",
    url: null,
    type: "book",
    status: "partially-verified",
    checkedOn: null,
    note: "2011 ist die hebräische Erstausgabe; die deutsche Ausgabe erschien 2013.",
  },
  // Bildquellen (Faksimiles)
  {
    id: "img-duerer-erasmus",
    author: "Albrecht Dürer",
    title: "Erasmus von Rotterdam, Kupferstich 1526 (National Gallery of Art)",
    year: "1526",
    url: null,
    type: "image",
    status: "partially-verified",
    checkedOn: null,
    note: "Scan über Wikimedia Commons, NGA Open Access (CC0) laut Commit dff1e3c; Lizenzseite im Audit nicht erneut geöffnet.",
  },
  {
    id: "img-kant-aufklaerung",
    author: "Immanuel Kant",
    title: "Beantwortung der Frage: Was ist Aufklärung? (Vermischte Schriften, Bd. 2, Halle 1799)",
    year: "1784",
    url: null,
    type: "image",
    status: "partially-verified",
    checkedOn: null,
    note: "Gemeinfrei (Druck von 1799). Herkunft laut Commit dff1e3c Wikimedia Commons.",
  },
  {
    id: "img-darwin-origin",
    author: "Charles Darwin",
    title: "On the Origin of Species, Titelseite der Erstausgabe (Biodiversity Heritage Library)",
    year: "1859",
    url: null,
    type: "image",
    status: "partially-verified",
    checkedOn: null,
    note: "Gemeinfrei. Herkunft laut Commit dff1e3c Wikimedia Commons / BHL.",
  },
] as const satisfies readonly Source[];

export type SourceId = (typeof SOURCES)[number]["id"];

const BY_ID = new Map<string, Source>(SOURCES.map((s) => [s.id, s]));

/** Liefert eine Quelle per ID; wirft, wenn die ID fehlt (fängt Tippfehler im Test ab). */
export function getSource(id: SourceId): Source {
  const s = BY_ID.get(id);
  if (!s) throw new Error(`Unbekannte Quelle: ${id}`);
  return s;
}
