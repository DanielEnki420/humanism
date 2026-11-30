import { describe, expect, it } from "vitest";
import { LANGUAGES, translations } from "@/lib/i18n";

/** Liefert alle Pfade eines Objekts, Arrays mit Länge – so fallen fehlende Einträge auf. */
function shape(value: unknown, path = ""): string[] {
  if (Array.isArray(value)) {
    return [`${path}[len=${value.length}]`, ...value.flatMap((v, i) => shape(v, `${path}[${i}]`))];
  }
  if (value && typeof value === "object") {
    return Object.keys(value)
      .sort()
      .flatMap((k) => shape((value as Record<string, unknown>)[k], path ? `${path}.${k}` : k));
  }
  return [`${path}:${typeof value}`];
}

function strings(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => strings(v, `${path}.${k}`));
  }
  return [];
}

describe("i18n", () => {
  it("alle Sprachen haben dieselbe Struktur und gleich lange Listen", () => {
    const de = shape(translations.de);
    for (const lang of LANGUAGES) expect(shape(translations[lang])).toEqual(de);
  });

  it("enthält keine leeren Texte", () => {
    for (const lang of LANGUAGES) {
      const empty = strings(translations[lang]).filter(([, s]) => s.trim() === "");
      expect(empty, lang).toEqual([]);
    }
  });

  it("die korrigierten Aussagen stehen in allen Sprachen so drin", () => {
    // Singer: gleiche Berücksichtigung von Interessen, nicht „gleiche Rechte“.
    expect(translations.de.ethics.items.map((i) => i.example).join(" ")).toContain(
      "gleichen Berücksichtigung von Interessen",
    );
    expect(translations.en.ethics.items.map((i) => i.example).join(" ")).toContain(
      "equal consideration of interests",
    );
    expect(translations.it.ethics.items.map((i) => i.example).join(" ")).toContain(
      "uguale considerazione degli interessi",
    );
    for (const lang of LANGUAGES) {
      const all = JSON.stringify(translations[lang]);
      expect(all, lang).not.toMatch(/Konfessionswechsel|religious switching|cambi di religione/);
      expect(all, lang).not.toMatch(/Vercel/);
      expect(all, lang).toMatch(/zongjiao/);
      expect(all, lang).toMatch(/\/__l5e\//);
    }
  });
});
