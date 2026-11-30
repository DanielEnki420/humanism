// Anteil religiös Ungebundener in Prozent, mit einer Nachkommastelle wie im Original.
// Quelle: Pew Research Center, „How the Global Religious Landscape Changed From 2010 to 2020“
// (9. Juni 2025), Appendix B „Religious composition table“ (Spalte „Religiously unaffiliated“).
// China nach der neuen Methodik des Berichts: CGSS 2010 bzw. CGSS 2018, Frage nach
// „zongjiao“-Zugehörigkeit (siehe Appendix A).
// Geprüft am 30.11.2026 gegen das PDF; siehe docs/audit/HUMANITAS_AUDIT.md.

export const PEW_SOURCE_ID = "pew-2025-global-religious-change";

export const DATA_YEARS = [2010, 2020] as const;
export type DataYear = (typeof DATA_YEARS)[number];

/** Anzeige-Reihenfolge der Balken. Die Beschriftungen kommen je Sprache aus i18n. */
export const PEW_REGION_IDS = ["CN", "CZ", "NL", "DE", "US", "WORLD"] as const;
export type PewRegionId = (typeof PEW_REGION_IDS)[number];

export const PEW_UNAFFILIATED: Record<PewRegionId, Record<DataYear, number>> = {
  CN: { 2010: 87.4, 2020: 89.6 },
  CZ: { 2010: 68.5, 2020: 72.8 },
  NL: { 2010: 45.5, 2020: 54.1 },
  DE: { 2010: 31.8, 2020: 36.1 },
  US: { 2010: 16.5, 2020: 29.7 },
  WORLD: { 2010: 23.3, 2020: 24.2 },
};

/** Werte eines Jahres in Anzeige-Reihenfolge. */
export function valuesFor(year: DataYear): number[] {
  return PEW_REGION_IDS.map((id) => PEW_UNAFFILIATED[id][year]);
}

/** Veränderung 2010→2020 in Prozentpunkten, aus den ungerundeten Werten gerundet. */
export function deltaPoints(id: PewRegionId): number {
  const v = PEW_UNAFFILIATED[id];
  return Math.round(v[2020] - v[2010]);
}
