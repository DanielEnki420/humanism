import { describe, expect, it } from "vitest";
import { SOURCES, getSource } from "@/content/sources";
import { DOCUMENT_LINKS, ETHICS_SOURCE_LINK, SOURCE_LINKS } from "@/content/links";
import { PEW_SOURCE_ID } from "@/content/pew";
import { LANGUAGES, translations } from "@/lib/i18n";

describe("Quellenregister", () => {
  it("IDs sind eindeutig", () => {
    const ids = SOURCES.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("Pflichtfelder und Status sind gültig", () => {
    for (const s of SOURCES) {
      expect(["verified", "partially-verified", "unverified"], s.id).toContain(s.status);
      expect(s.title.trim(), s.id).not.toBe("");
      expect(s.note.trim(), s.id).not.toBe("");
      if (s.checkedOn !== null) expect(s.checkedOn, s.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (s.status === "verified")
        expect(s.checkedOn, `${s.id} braucht ein Prüfdatum`).not.toBeNull();
      if (s.url !== null) expect(s.url, s.id).toMatch(/^https:\/\//);
    }
  });

  it("alle verlinkten Inhalte zeigen auf vorhandene Einträge", () => {
    for (const l of [...DOCUMENT_LINKS, ...SOURCE_LINKS, ETHICS_SOURCE_LINK]) {
      const s = getSource(l.sourceId);
      expect(l.url).toBe(s.url);
      expect(l.url).not.toBe("");
    }
    expect(getSource(PEW_SOURCE_ID).status).toBe("verified");
  });

  it("Link-Listen sind so lang wie die Texte in jeder Sprache", () => {
    for (const lang of LANGUAGES) {
      expect(translations[lang].documents.items.length, lang).toBe(DOCUMENT_LINKS.length);
      expect(translations[lang].sources.items.length, lang).toBe(SOURCE_LINKS.length);
    }
  });

  it("unbekannte IDs werfen", () => {
    // @ts-expect-error absichtlich falsche ID
    expect(() => getSource("gibt-es-nicht")).toThrow();
  });
});
