// Römische Kapitelziffern für Inhaltsverzeichnis & Randspalte.
export const ROMAN = [
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
  "XII",
  "XIII",
  "XIV",
  "XV",
  "XVI",
];

// Lesetext in Listen/Spalten: Buchschrift, Vordergrundfarbe, etwas kleiner als der Haupttext.
export const ITEM_TEXT = "mt-2 font-text text-[1.0625rem] leading-relaxed text-foreground/80";

/** Pixelmaße der Scans in public/faksimiles – verhindern Layoutsprünge beim Laden. */
export const FACSIMILE_SIZES: Record<string, [number, number]> = {
  "/faksimiles/duerer-erasmus-1526.webp": [772, 1000],
  "/faksimiles/kant-aufklaerung-1784.webp": [808, 1096],
  "/faksimiles/darwin-origin-1859.webp": [634, 1100],
};
