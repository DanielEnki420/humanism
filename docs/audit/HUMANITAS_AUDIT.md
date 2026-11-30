# HUMANITAS – Qualitätssicherung (Audit)

| | |
|---|---|
| Projekt | DanielEnki420/humanism (https://humanism.lovable.app) |
| Referenzstand | `25e27a2d6e968bfb6bfe83135daa1f2f8ad1516e` (main) |
| Live-Stand am 30.11.2026 | Commit `e09d396` laut `data-commit-sha` im Live-HTML (25e27a2 ändert nur LICENSE/README) |
| Branch | `qa/audit-2026-11` – **nicht gemergt, nicht deployt** |
| Datum | 30.11.2026 |
| Durchgeführt von | Claude (KI-Assistent) im Auftrag von Daniel Buttadauro |

## 0. Vorbemerkung zur Ausgangslage

Ein schriftlicher Bericht des externen Audits lag **nicht** vor, nur der Referenz-Commit. Als „Befunde des externen Audits“ wurden deshalb die zehn Arbeitsaufträge des Auftrags behandelt. Jeder Auftrag wurde gegen den Git-Stand geprüft (Abschnitt 2). Befunde, die darüber hinaus auftauchten, sind als „neu“ gekennzeichnet.

Grundsatz dieses Berichts: Es steht nur drin, was tatsächlich geprüft wurde. Wo etwas aus Fachwissen stammt oder nicht geprüft werden konnte, steht das ausdrücklich dabei.

## 1. Zusammenfassung

| Bereich | Vorher (25e27a2) | Nachher (Branch) |
|---|---|---|
| Automatisierte Tests | keine | 19 Unit-Tests, 26 E2E-Tests (+1 bewusst übersprungen), alle grün |
| Typecheck / Lint / Build | Lint grün, Build grün; Typecheck nach dem nötigen TanStack-Update mit 1 Fehler | alle grün (Cloudflare- und Node-Build) |
| Abhängigkeiten (`bun audit --audit-level=high`) | **36 Befunde: 3 kritisch, 33 hoch** | **0** (1 Befund unter „hoch“) |
| axe-core (WCAG 2.1 A/AA, critical/serious) | 1 Regel verletzt (Kontrast Gold, 16 Stellen je Seite) | 0 in DE/EN/IT × hell/dunkel × Desktop/Mobil |
| Pew-Statistik | Anteile richtig, 2 von 6 Deltas falsch (China, Niederlande) | aus Originalwerten berechnet, per Test an Appendix B gebunden |
| Statistik ohne JavaScript | Balken und Zahlen auf **0 %** | echte Werte im Server-HTML, dazu Tabelle für Screenreader |
| Server-HTML für `?lang=en/it` | immer **deutsch** | in der angefragten Sprache |
| Inhaltliche Fehler | 12 Stellen (Abschnitt 4) | in DE, EN und IT korrigiert |
| Datenschutzerklärung | Hoster falsch (Vercel), Lovable-Telemetrie nicht erwähnt | Cloudflare, Lovable-Telemetrie beschrieben – **juristisch noch von Daniel zu prüfen** |
| Quellen | ohne Register, Link-Zuordnung über Array-Position | Register mit 26 Einträgen, IDs und Prüfstatus |
| Toter Link | Humanist Manifesto III (404) | ersetzt |
| Schriftlizenzen | OFL-Text fehlte | `public/fonts/OFL.txt` |

Das Erscheinungsbild ist unverändert, mit zwei bewussten Ausnahmen: Das Gold im hellen Modus ist leicht abgedunkelt (Barrierefreiheit), und das Diagramm zählt beim Einblenden nicht mehr von 0 hoch (die Werte stehen sofort da; der Jahreswechsel ist weiter animiert).

## 2. Prüfung der zehn Aufträge

| # | Auftrag | Ergebnis |
|---|---|---|
| 1 | Befunde gegen Git-Stand verifizieren | Kein Befundbericht vorhanden; Aufträge 2–10 einzeln geprüft (siehe unten). |
| 2 | Vitest, Playwright, axe, GitHub Actions | Umgesetzt (Abschnitt 5). Erster CI-Lauf auf GitHub am 30.11.2026 grün (Run 46383615363). |
| 3 | Kontaktformular | Bestätigt: keine Längenlimits, kein Timeout, Einwilligung ohne Feldnamen, HTTP-Status ungeprüft. Behoben (Abschnitt 3.2). |
| 4 | Umami und Lovable-Telemetrie | Neu: Lovable fügt live ein eigenes Tracking-Skript ein, das nicht in der Datenschutzerklärung stand (Abschnitt 3.3). |
| 5 | Singer, Popper, Peer-Review, Atheismus, Glaube | Alle fünf bestätigt und korrigiert, dazu sechs weitere Stellen (Abschnitt 4). |
| 6 | Pew gegen Originaldaten, eindeutige IDs | Anteile richtig, zwei Deltas falsch; jetzt per Länder-ID (Abschnitt 3.1). |
| 7 | Statistik ohne JavaScript | Bestätigt (0 %), behoben. |
| 8 | Quellenregister | `src/content/sources.ts`, 26 Einträge (Abschnitt 6). |
| 9 | index.tsx und i18n.ts modularisieren | Erledigt; nachweislich ohne sichtbare Änderung (Abschnitt 5.3). |
| 10 | Zitate, Daten, Drittmaterial, Lizenzen | Teilweise: Lizenzen geprüft, OFL ergänzt; Zitate nicht erneut am Original gelesen (Abschnitt 6). |

## 3. Technische Befunde und Änderungen

### 3.1 Statistik (Pew Research Center)

**Quelle:** Pew Research Center, *How the Global Religious Landscape Changed From 2010 to 2020*, 9. Juni 2025.

- Appendix B, Spalte „Religiously unaffiliated“: https://www.pewresearch.org/wp-content/uploads/sites/20/2025/06/PR_2025.06.09_global-religious-change_appendix-b.pdf
- Appendix A (Methodik China) und der Berichtstext lagen ebenfalls als PDF vor.
- Ausgewertet mit `pdftotext -layout`.

| Region | 2010 | 2020 | Δ exakt | Delta vorher | Delta jetzt |
|---|---|---|---|---|---|
| China | 87,4 | 89,6 | +2,2 | **+3** | +2 |
| Tschechien | 68,5 | 72,8 | +4,3 | +4 | +4 |
| Niederlande | 45,5 | 54,1 | +8,6 | **+8** | +9 |
| Deutschland | 31,8 | 36,1 | +4,3 | +4 | +4 |
| USA | 16,5 | 29,7 | +13,2 | +13 | +13 |
| Welt | 23,3 | 24,2 | +0,9 | +1 | +1 |

**Ursache:** Das Delta wurde aus den bereits gerundeten Anteilen berechnet (90 − 87 = 3). Die Werte steckten in Arrays, deren Bedeutung von der Reihenfolge der Länderbeschriftung in drei Sprachdateien abhing.

**Änderung:** `src/content/pew.ts` speichert die Werte mit einer Nachkommastelle je ID (`CN`, `CZ`, `NL`, `DE`, `US`, `WORLD`). Die Beschriftungen sind je Sprache an dieselben IDs gebunden. Der Test `tests/unit/pew.test.ts` vergleicht jeden Wert mit Appendix B.

**Ebenfalls geprüft:**
- „1,9 Mrd., ~24 %“: richtig laut Bericht (24,2 %).
- „Drittgrößte Gruppe“: richtig.
- „Nordamerika +13 Pp.“: richtig (17,2 → 30,2).
- Europa (18,7 → 25,3, also +6,6, im Bericht „7 points“): jetzt mit +7 genannt.

**Wortlaut korrigiert:**
- Aus „Konfessionswechsel“ wird „Menschen verließen ihre Religion, meist christlich Erzogene“ (Pew: *religious switching*, vor allem Austritte).
- Die China-Fußnote nennt jetzt CGSS 2010/2018 und die Frage nach *zongjiao*-Zugehörigkeit (Appendix A).

**Darstellung ohne JavaScript:**
- Vorher startete das Diagramm bei 0 und zählte erst per IntersectionObserver hoch. Server-HTML, No-JS-Leser und Suchmaschinen sahen deshalb 0 %.
- Jetzt stehen die Werte schon im Server-HTML. Zusätzlich gibt es eine `sr-only`-Tabelle; das sichtbare Balkenraster ist `aria-hidden`.
- Abgesichert durch einen SSR-Test (`renderToString`) und einen E2E-Test mit abgeschaltetem JavaScript.

### 3.2 Kontaktformular (Web3Forms)

| Prüfpunkt | Vorher | Nachher |
|---|---|---|
| Eingabelimits | keine | `maxLength` 100 / 254 / 5000 |
| Timeout | keiner (Button blieb ggf. dauerhaft auf „Senden…“) | 10 s per `AbortController`, danach Fehlermeldung |
| HTTP-Status | ignoriert, nur `json.success` | `res.ok && json.success`; nicht lesbares JSON gilt als Fehler |
| Einwilligung | Checkbox ohne `name`, nicht im Versand | `name="consent" value="yes"` |
| Missbrauchsschutz | Honeypot `botcheck` | unverändert (Honeypot). Rate-Limits liegen bei Web3Forms; deren Umfang ist **nicht geprüft**. |
| Zugangsschlüssel | im Client-Code | unverändert. Web3Forms-Schlüssel sind nach meinem Kenntnisstand für den Client gedacht (wahrscheinlich, nicht geprüft). |
| Datenschutztext | Web3Forms nur als „Dienstleister“ genannt | als Auftragsverarbeiter benannt, Verweis auf deren Datenschutzerklärung |

**Offen:** Sitz von Web3Forms, Speicherort und ein möglicher Drittlandtransfer konnten **nicht** geprüft werden. web3forms.com/privacy antwortet automatisierten Abrufen mit HTTP 403. Daniel sollte die Seite im Browser lesen und den Datenschutztext gegebenenfalls ergänzen (z. B. USA-Transfer, Standardvertragsklauseln).

### 3.3 Telemetrie (neu)

Geprüft am 30.11.2026 durch Abruf des Live-HTML mit `curl` (normaler User-Agent) und statische Analyse der eingebundenen Skripte.

**Umami** (`analytics.oli-vera.eu`)
- Im Code (`src/routes/__root.tsx`) mit `data-do-not-track="true"` eingebunden.
- In der Datenschutzerklärung beschrieben.
- Die Angaben zur Serverseite (keine IP-Speicherung, keine Cookies) stammen aus dem bestehenden Text und wurden **nicht** am Umami-Server geprüft.

**Lovable** (`/__l5e/events.<hash>.js`)
- Wird von der Plattform beim Ausliefern eingefügt; steht **nicht im Repository**.
- Attribute: `data-autocapture="1"` und `data-consent="1"`.
- Gesendet wird an denselben Host (`/__l5e/trackevents`).
- Ereignistypen laut Skript: `session_started`, `page_viewed` (Pfad, Referrer-Host und -Pfad), `element_clicked` (Elementtyp, -pfad, Klickposition, Viewport), `page_engagement`, `web_vital`, `client_error`, `resource_error`, `frontend_span`.
- Session-Replay (rrweb) ist im Skript angelegt. Die Sample-Rate-Attribute fehlen im Live-HTML, die Rate ist damit laut Code 0. Eingaben würden maskiert (`maskAllInputs`).
- Keine Zugriffe auf `document.cookie`, `localStorage` oder `sessionStorage` gefunden.

**Befund:** Diese Verarbeitung war in der Datenschutzerklärung nicht erwähnt.
- **Änderung:** In DE/EN/IT gibt es jetzt einen eigenen Abschnitt „Nutzungs- und Fehlerdaten (Lovable)“. Die genannte Rechtsgrundlage (Art. 6 Abs. 1 lit. f DSGVO) ist ein Vorschlag und **keine Rechtsberatung**.
- **Empfehlung:** In den Lovable-Projekteinstellungen prüfen, ob sich die Telemetrie abschalten lässt. Aus dem Repository heraus geht das nicht.

**Hosting**
- Die Antwort-Header zeigen `server: cloudflare` und `cf-ray … FRA`.
- Die Datenschutzerklärung nannte „Vercel“; korrigiert auf Cloudflare.

**Sicherheits-Header live**
- Vorhanden: HSTS, `x-content-type-options: nosniff`, `referrer-policy`.
- **Keine** Content-Security-Policy und kein Clickjacking-Schutz (`frame-ancestors` / `X-Frame-Options`). Die Header setzt Lovable; das Repository hat darauf keinen Einfluss. Einstufung: mittel.

**Nebenwirkung dieses Audits**
- Beim ersten Baseline-Screenshot-Lauf (30.11.2026, vormittags) war Umami nicht blockiert. Etwa 12 Seitenaufrufe aus Headless-Chromium sind deshalb in Umami gelandet; sie lassen sich dort nach Zeitpunkt herausfiltern.
- Alle späteren Läufe und alle Tests blockieren Umami und `/__l5e/`.

### 3.4 Server-Rendering und Sprache

- **Vorher:** Die Startsprache war immer `de`. Die Sprache aus `?lang` wurde erst im Client per Effekt gesetzt, das Server-HTML für `?lang=en` war also deutsch. Kanonische und hreflang-Links zeigten auf Seiten mit falschem Inhalt.
- **Jetzt:** Die Startsprache kommt aus dem Loader. Eine in `localStorage` gespeicherte Sprache wird nur ohne `?lang` und erst nach der Hydration übernommen.
- **Geprüft** mit 5 Fällen in Chromium: keine Hydration-Warnung. Die einzige Konsolenmeldung ist das absichtlich blockierte Umami-Skript.

### 3.5 Abhängigkeiten

`bun audit --audit-level=high` mit bun 1.4.4.

**Vorher: 36 Befunde (3 kritisch, 33 hoch).** Relevant für die Laufzeit:
- `@tanstack/react-start` 1.167.50 / `start-server-core` 1.167.22: **kritisch**, reflektiertes XSS in Server-Function-Antworten. Die Seite definiert keine Server-Functions, aber `/_serverFn/…` ist eingebunden (lokaler Test: HTTP 500 statt 404). Die Lücke galt deshalb als erreichbar.
- `seroval` 1.6.2 (SSR-Serialisierung): hoch, mehrere Probleme in der `fromJSON`-Deserialisierung.

Der Rest betraf Build- und Dev-Werkzeuge: shell-quote (kritisch, über launch-editor in den Lovable-Devtools), vite, postcss, nanoid, js-yaml, browserslist, source-map-js, brace-expansion, undici, zod.

**Vorgehen:** Nach einer zweiten Meinung (Advisor) in zwei getrennten Commits, damit jeder für sich zurückgenommen werden kann.

1. `6748bb8`: TanStack Start 1.170.0 / Router 1.170.46, `seroval` und `seroval-plugins` auf `~1.6.12`. Das liegt in TanStacks Bereich `^1.6.7`; der Sprung auf 1.8 wurde bewusst vermieden. undici-Override auf `^7.30.2`. Dazu der nötige Typ-Fix im `ErrorComponent`.
2. `6578374`: `bun audit fix` innerhalb der erlaubten Bereiche (u. a. vite 8.1.6).

**Nachher: 0 Befunde ab „hoch“.** `bun install --frozen-lockfile` läuft. Alle neuen Versionen waren älter als die 24-Stunden-Sperre aus `bunfig.toml`; diese Einstellung blieb unverändert.

**Nachweis:** Screenshots vor und nach jedem der beiden Commits sind byte-identisch. Im SSR-HTML kamen nur `fetchPriority="low"` und zwei zusätzliche `modulepreload`-Hinweise dazu.

## 4. Inhaltliche Korrekturen (DE, EN, IT gleichlautend)

| Stelle | Vorher (DE) | Problem | Jetzt |
|---|---|---|---|
| Ethik, Beispiel Tierethik | Singer: Tiere haben „dasselbe Recht auf Leidfreiheit“, „allein auf Empathie“ | Singer argumentiert mit gleicher Berücksichtigung von Interessen, nicht mit Rechten, und mit unparteiischer Abwägung statt Empathie | Prinzip der gleichen Berücksichtigung von Interessen |
| Wissenschaft, Falsifizierbarkeit | „Nur was widerlegbar ist, ist wissenschaftlich“ | Popper formuliert ein Abgrenzungskriterium empirischer Wissenschaft | als Abgrenzungskriterium formuliert |
| Wissenschaft, Peer-Review | „…bevor etwas als gesichert gilt“ | Begutachtung sichert nichts ab | prüft vor Veröffentlichung, fängt viele, nicht alle Fehler; Gewicht erst durch Wiederholung |
| Wissenschaft, Quellenzeile | ganze Liste „nach Popper“, 1934 | Zuschreibung zu weit; Impressum 1935 | nur Falsifizierbarkeit Popper zugeschrieben, Erscheinungsdaten präzisiert |
| Abgrenzung, Atheismus | „allein die Verneinung eines Gottesglaubens“ | lässt den „schwachen“ Atheismus (Fehlen eines Glaubens) aus | „Fehlen eines Gottesglaubens oder dessen Verneinung“ |
| Einwand „Humanismus ist auch Glaube“ | religiöser Glaube „meint meist eine Gewissheit, die nicht von Belegen abhängt“ | Verallgemeinerung | „wird oft so verstanden; viele Theologinnen und Theologen beschreiben ihn als mit Vernunft vereinbares Vertrauen“ |
| Zeittafel, Sloterdijk 1999 | „öffentliche Debatte mit Jürgen Habermas“ | Habermas debattierte nicht direkt mit; Sloterdijk griff ihn in einem offenen Brief an | so formuliert |
| Zeittafel, Charvaka | „~600 v. Chr.“ ohne Einschränkung | Datierung unsicher, Überlieferung fast nur über Gegner | Hinweis ergänzt |
| Weiterlesen, Grayling | „Das gute Buch“ | für den deutschen Titel kein Beleg gefunden | Originaltitel *The Good Book* in allen Sprachen (ohne Untertitel, siehe Abschnitt 6) |
| Daten, Erläuterung | „Konfessionswechsel“; Europa ohne Zahl | ungenau | siehe 3.1 |
| Dokumente, Amsterdam-Deklaration | „1952 · rev. 2022“ | Fassung 2002 fehlte (aus ihr stammt das Zitat) | „1952 · 2002 · 2022“ |
| Datenschutz, Stand | „Juni 2026“ | Text geändert | „November 2026“ |

**Grundlage:** Bei Singer, Popper, Sloterdijk und Charvaka beruhen die Korrekturen auf Fachwissen. Primärtexte wurden in diesem Audit nicht neu gelesen. Im Quellenregister ist das so vermerkt.

**Absicherung:** Ein Test verlangt, dass die Kernformulierungen in allen drei Sprachen stehen. Er schlägt fehl, sobald „Konfessionswechsel“, „religious switching“, „cambi di religione“ oder „Vercel“ wieder auftauchen.

## 5. Tests und Prüfungen

Alle Zahlen stammen aus Läufen vom 30.11.2026 auf dem letzten Commit des Branches.

| Prüfung | Befehl | Ergebnis |
|---|---|---|
| Typecheck | `bun run typecheck` | 0 Fehler |
| Lint | `bun run lint` | 0 Fehler, 0 Warnungen |
| Unit-Tests | `bun run test` | **19 bestanden** in 5 Dateien |
| Produktions-Build (Cloudflare) | `bun run build` | erfolgreich |
| Build für E2E (Node) | `bun run build:node` | erfolgreich |
| E2E + axe | `bun run test:e2e` | **26 bestanden**, 1 übersprungen (Mobile-Menü-Test im Desktop-Profil, gewollt) |
| Abhängigkeiten | `bun run audit:deps` | 0 Befunde ab „hoch“ |

### 5.1 Unit-Tests (Vitest)

- `i18n.test.ts` (3 Tests): gleiche Struktur und Listenlängen in DE/EN/IT, keine leeren Texte, korrigierte Aussagen vorhanden.
- `pew.test.ts` (5): IDs eindeutig, Werte = Appendix B, Deltas, Reihenfolge, Beschriftung je Sprache.
- `sources.test.ts` (5): IDs eindeutig, Pflichtfelder, „verified“ nur mit Prüfdatum, Links zeigen auf Registereinträge, Listenlängen passen zu den Texten.
- `datachart.test.tsx` (2): Server-HTML enthält die echten Werte und die Screenreader-Tabelle.
- `contact-form.test.tsx` (4): Limits, erfolgreicher Versand (Honeypot, Einwilligung, Signal), HTTP-Fehler, Timeout nach 10 s.

### 5.2 E2E (Playwright, Chromium) und axe

- **Gegen den Produktions-Build** mit Node-Preset. Die Cloudflare-Workers-Laufzeit wird dabei **nicht** getestet (siehe Risiken).
- Umami, `/__l5e/` und Web3Forms sind in allen Tests blockiert bzw. gemockt.
- **Abgedeckt:**
  - Sprachwechsel DE→EN→IT→DE (Text, `html lang`, URL) und das Merken der Sprache
  - Server-HTML je Sprache ohne JavaScript
  - Diagramm ohne JavaScript
  - Theme-Umschalter mit Speicherung
  - Inhaltsverzeichnis-Sprung
  - Mobile-Menü mit Escape
  - Quiz komplett durchgespielt und neu gestartet
  - Diagramm-Jahreswechsel
  - Kontaktformular: Erfolg, Serverfehler, Pflichtfelder
- **axe:** WCAG 2.0/2.1 A und AA in DE/EN/IT × hell/dunkel, jeweils Desktop und Mobil (12 Läufe). Gate: keine Befunde der Schwere *critical* oder *serious*. Geprüft wird der Ausgangszustand der Seite; Zwischenzustände (beantwortetes Quiz, Formularmeldungen) nicht.

### 5.3 Nachweis „ohne visuelle Änderung“ (Modularisierung)

- **Vorgehen:**
  - Vor der Modularisierung: 12 ganzseitige Screenshots (DE/EN/IT × hell/dunkel × 1280 px / 375 px, reduzierte Bewegung) und das Server-HTML je Sprache.
  - Nach der Modularisierung (`9c2cb6d`): dieselben Aufnahmen.
- **Ergebnis:** **12 von 12 Bildern byte-identisch**, Server-HTML identisch (ohne Asset-Hashes und Inline-Skripte).
- Die Bilder sind ein lokaler Einmal-Nachweis und kein CI-Gate.
- **Neue Struktur:**
  - `src/lib/i18n/{types,de,en,it,index}.ts`; der Importpfad `@/lib/i18n` bleibt gleich.
  - `src/content/{site,links,pew,sources}.ts`
  - `src/components/book.tsx` und `book-constants.ts`
  - `src/components/site/{SiteHeader,SiteFooter,DataChart,FallacyQuiz,ContactForm}.tsx`
  - `src/routes/index.tsx`: von 1331 auf etwa 590 Zeilen.

### 5.4 CI (`.github/workflows/ci.yml`)

- **Job „check“:** Typecheck, Lint, Unit-Tests, Cloudflare-Build, Node-Build, Playwright mit Chromium.
- **Job „audit“:** `bun audit --audit-level=high` (schlägt bei hohen oder kritischen Befunden fehl).
- Bun ist auf 1.4.4 gepinnt, die Installation läuft mit `--frozen-lockfile`.
- Actions sind per Major-Tag eingebunden, nicht per Commit-SHA (Empfehlung: auf SHAs umstellen).
- Erster Lauf am 30.11.2026 grün: Audit-Job 9 s, Prüf-Job 1 min 9 s (https://github.com/DanielEnki420/humanism/actions/runs/46383615363). Hinweis von GitHub: `actions/checkout@v4` und `actions/setup-node@v4` laufen noch auf Node 20 (veraltet).

### 5.5 Prüfung der Live-Seite nach dem Merge (30.11.2026)

PR #6 wurde um 15:16 Uhr (MEZ) gemergt (`6f01397`). Die Live-Seite zeigte den neuen Stand erst nach rund 20 Minuten; bis dahin lieferte sie den alten Stand `25e27a2`. Die Ursache der Verzögerung ist nicht geklärt (Lovable zeigte keinen Fehler).

| Prüfung | Ergebnis |
|---|---|
| Stand | `data-commit-sha` im Live-HTML = `6f01397`; neue Texte, Screenreader-Tabelle und `/fonts/OFL.txt` (HTTP 200) vorhanden |
| Browsertests gegen https://humanism.lovable.app | **26 bestanden**, 1 übersprungen (dieselbe Suite wie in 5.2; Web3Forms gemockt, keine echte Nachricht gesendet, Umami und `/__l5e/` blockiert) |
| axe (critical/serious) | 0 Befunde in DE/EN/IT × hell/dunkel |
| Konsole, Hydration | in allen drei Sprachen keine Fehler und keine Hydration-Warnung |
| Diagramm | China +2, Niederlande +9 (Chromium und Browser-Pane) |
| `/_serverFn/…` | allgemeine Fehlerseite (HTTP 500), Eingabe wird nicht zurückgegeben |
| Header | HSTS, `nosniff`, Referrer-Policy vorhanden; weiterhin keine CSP und kein Clickjacking-Schutz |
| Tracking | Umami und Lovable-Skript weiterhin eingebunden, Datenschutztext nennt beide |

**Nicht prüfbar von außen:** welche Abhängigkeitsversionen Lovable tatsächlich gebaut hat. Dass die Seite fehlerfrei läuft, spricht dafür, ist aber kein Nachweis.

## 6. Quellenregister und Lizenzen

`src/content/sources.ts` enthält 26 Quellen, jeweils mit ID, Autor, Titel, Jahr, URL, Typ, Status, Prüfdatum und Notiz. Dokument- und Quellenlinks der Seite werden daraus erzeugt, ein Test sichert die Zuordnung.

| Status | Anzahl | Bedeutung |
|---|---|---|
| verified | 2 | Pew-Daten (Original-PDF) und Wortlaut des Amsterdam-Zitats (Fassung 2002 auf der Seite der Humanists International) |
| partially-verified | 24 | Link erreichbar, Titel/Jahr im Katalog bestätigt oder Zitat nur über Sekundärquellen belegt; Inhalt nicht am Original gelesen |
| unverified | 0 | – |

**Link-Prüfung (30.11.2026, HTTP-Status):**
- Humanist Manifesto III: **404**. Ersetzt durch `americanhumanist.org/humanism/humanist-manifesto-iii/`; die Titelseite stimmt. Manifest I und II auf denselben neuen Pfad umgestellt.
- giordano-bruno-stiftung.de ohne `www`: keine Antwort; mit `www`: 200.
- un.org: 403 für automatisierte Abrufe (Bot-Schutz), nicht im Browser nachgeprüft.

**Zitate (am 30.11.2026 nachgeprüft):**
- **Amsterdam-Deklaration 2002:** Der englische Wortlaut steht auf `humanists.international/policy/amsterdam-declaration-2002` wortgleich als erster Grundsatz. Die Fassung von 2002 nummeriert ihre Grundsätze nicht; die Angabe „Art. 1“ war ungenau und heißt jetzt „erster Grundsatz“ (DE/EN/IT). Status: **verified**.
- **Russell, *The Triumph of Stupidity* (1933):** Der Satz steht wortgleich auf russell-j.com (Transkription, Quelle *Mortals and Others*, Bd. 2, S. 28). Das ist eine Sekundärquelle; das Buch selbst wurde nicht gelesen. Status: partially-verified.
- **Sagan, *Broca's Brain*:** Zitatsammlungen führen den Satz auf dieses Buch (S. 15) zurück, Wortlaut und Seite weichen je nach Quelle ab. Am Buch nicht bestätigt, deshalb bleibt es „partially-verified“. Die Fundstelle auf der Seite bleibt, ist aber nicht abgesichert.
- **Literaturliste:** Titel und Jahr von Sagan, Pinker, Russell, Nussbaum, Schmidt-Salomon, Singer und Popper sind im Katalog Open Library bestätigt, ebenso Grayling 2011 (dort als *A Humanist Bible*).
- **Grayling:** Die Seite nennt jetzt nur „The Good Book“, weil der britische Untertitel *A Secular Bible* im Katalog nicht auftauchte und der deutsche Titel „Das gute Buch“ nicht belegt war.

**Lizenzen:**
- **Schriften** (Fraunces, Inter, Source Serif 4): SIL OFL 1.1.
  - Die OFL verlangt, dass Copyright-Hinweis und Lizenztext mitgeliefert werden; beides fehlte.
  - Jetzt `public/fonts/OFL.txt`, Lizenztexte aus `google/fonts` (`ofl/*/OFL.txt`).
  - Keiner der drei Copyright-Hinweise nennt einen „Reserved Font Name“. Die Untermengen-Dateien (`latin`, `latin-ext`) dürfen die Namen also behalten.
- **Faksimiles:**
  - Dürer: NGA, CC0.
  - Kant: Druck von 1799, gemeinfrei.
  - Darwin: Biodiversity Heritage Library, gemeinfrei.
  - Herkunft laut Commit `dff1e3c`; die Lizenzseiten wurden in diesem Audit nicht erneut geöffnet.
- **Code:** MIT. Die LICENSE nannte „Daniel Enki“, Meta-Autor und Byline „Daniel Buttadauro“; auf Daniels Wunsch einheitlich „Daniel Buttadauro“.

## 7. Offene Risiken und Empfehlungen

| # | Risiko | Einstufung | Empfehlung |
|---|---|---|---|
| 1 | Lovable-Telemetrie lässt sich aus dem Repo nicht abschalten | mittel (Datenschutz) | Lovable-Einstellungen prüfen; Datenschutztext rechtlich prüfen lassen |
| 2 | Datenschutztexte (Lovable, Web3Forms, Rechtsgrundlagen) sind Entwürfe | mittel | Prüfung durch Daniel oder fachkundige Person vor dem Merge |
| 3 | Sitz und Drittlandtransfer von Web3Forms ungeklärt | mittel | Datenschutzseite von Web3Forms im Browser lesen und Text ergänzen |
| 4 | Keine CSP und kein Clickjacking-Schutz live | mittel | Bei Lovable anfragen bzw. eigene Domain mit eigenen Headern |
| 5 | E2E in CI testet die Node-Laufzeit, nicht Cloudflare Workers | niedrig | Am 30.11.2026 einmal gegen die Live-Seite gelaufen (Abschnitt 5.5); optional `wrangler dev` in CI |
| 6 | Lovable baut evtl. mit eigener Auflösung der Abhängigkeiten; KI-Bearbeitungen in Lovable könnten `package.json` (Overrides) ändern | mittel | Nach dem Deploy die Version im Live-Build prüfen; Overrides nicht entfernen |
| 7 | Actions `checkout@v4`/`setup-node@v4` nutzen das veraltete Node 20 | niedrig | Auf die nächste Major-Version heben, möglichst per Commit-SHA |
| 8 | Sagan- und Russell-Zitat nur über Sekundärquellen, Literaturinhalte nicht gelesen | niedrig | Bei Gelegenheit am Buch nachlesen und Status auf „verified“ setzen |
| 9 | Kontaktformular: Schutz vor Massenversand nur per Honeypot und Web3Forms | niedrig | Bei Spam Cloudflare Turnstile oder hCaptcha ergänzen |
| 10 | axe prüft nur den Ausgangszustand | niedrig | Bei Bedarf Tests für Quiz- und Formularzustände ergänzen |
| 11 | Abhängigkeiten veralten wieder | laufend | CI-Audit-Job fängt neue hohe Befunde; Dependabot o. ä. erwägen |

## 8. Gesamtbewertung vorher/nachher

**Vorher (25e27a2)**
- Inhaltlich sorgfältig, mit belegten Kernzahlen.
- Technisch ohne Sicherheitsnetz: keine Tests, keine CI.
- Eine kritische Laufzeit-Schwachstelle in einer Abhängigkeit.
- Zwei falsche Kennzahlen; ohne JavaScript ein Diagramm voller Nullen.
- Englisch und Italienisch nur nach Hydration.
- Eine unvollständige Datenschutzerklärung, ein toter Dokumentlink, ein Kontrastfehler.
- Mehrere fachlich verkürzte oder überzeichnete Aussagen.

**Nachher (Branch)**
- Alle automatisierten Prüfungen der Abnahmekriterien laufen grün: Tests, Build, Typecheck, Lint, 0 hohe oder kritische Abhängigkeitsbefunde, 0 axe-Befunde der Stufe critical/serious.
- Die drei Sprachfassungen sind inhaltlich gleich und durch Tests aneinander gebunden.
- Die Daten sind an ihre Quelle gebunden, der Prüfstatus jeder Quelle ist nachvollziehbar.
- Das Erscheinungsbild ist erhalten.

**Was noch nicht erfüllt ist**
- Die Datenschutztexte brauchen Daniels Freigabe.

**Nicht gemergt, nicht deployt.** Merge in `main` (und damit das Live-Deployment über Lovable) nur nach Freigabe durch Daniel.

## Anhang: Commits auf `qa/audit-2026-11`

| Commit | Inhalt |
|---|---|
| `9c2cb6d` | Modularisierung ohne sichtbare Änderung |
| `f182997` | Pew per ID, SSR-Sprache, No-JS-Diagramm, Formular, Inhaltskorrekturen, Datenschutz, Quellenregister, OFL |
| `365b43e` | Tests (Vitest, Playwright, axe), Kontrast-Fix, CI-Workflow |
| `6748bb8` | Sicherheitsupdate TanStack Start und seroval |
| `6578374` | `bun audit fix` für Build- und Dev-Werkzeuge |
| (dieser) | Auditbericht |
