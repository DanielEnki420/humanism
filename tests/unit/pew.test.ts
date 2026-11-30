import { describe, expect, it } from "vitest";
import { PEW_REGION_IDS, PEW_UNAFFILIATED, deltaPoints, valuesFor } from "@/content/pew";
import { LANGUAGES, translations } from "@/lib/i18n";

// Abgeschrieben aus Pew Research Center (2025), Appendix B „Religious composition table“,
// Spalte „Religiously unaffiliated“ (Prozent). Geprüft am 30.11.2026.
const APPENDIX_B = {
  CN: [87.4, 89.6],
  CZ: [68.5, 72.8],
  NL: [45.5, 54.1],
  DE: [31.8, 36.1],
  US: [16.5, 29.7],
  WORLD: [23.3, 24.2],
} as const;

describe("Pew-Daten", () => {
  it("IDs sind eindeutig und vollständig", () => {
    expect(new Set(PEW_REGION_IDS).size).toBe(PEW_REGION_IDS.length);
    expect([...PEW_REGION_IDS].sort()).toEqual(Object.keys(APPENDIX_B).sort());
    expect(Object.keys(PEW_UNAFFILIATED).sort()).toEqual(Object.keys(APPENDIX_B).sort());
  });

  it("Werte entsprechen Appendix B", () => {
    for (const id of PEW_REGION_IDS) {
      expect(PEW_UNAFFILIATED[id][2010], id).toBe(APPENDIX_B[id][0]);
      expect(PEW_UNAFFILIATED[id][2020], id).toBe(APPENDIX_B[id][1]);
    }
  });

  it("Deltas kommen aus den ungerundeten Werten", () => {
    expect(PEW_REGION_IDS.map(deltaPoints)).toEqual([2, 4, 9, 4, 13, 1]);
  });

  it("valuesFor hält die Anzeige-Reihenfolge ein", () => {
    expect(valuesFor(2020)).toEqual(PEW_REGION_IDS.map((id) => APPENDIX_B[id][1]));
  });

  it("jede Sprache beschriftet genau diese IDs", () => {
    for (const lang of LANGUAGES) {
      expect(Object.keys(translations[lang].data.regions).sort(), lang).toEqual(
        [...PEW_REGION_IDS].sort(),
      );
    }
  });
});
