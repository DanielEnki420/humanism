// Verknüpfungen zwischen Inhalten und Quellenregister. Name, Jahr und Link kommen aus
// src/content/sources.ts; die Reihenfolge entspricht documents.items bzw. sources.items in i18n.
import { getSource, type SourceId } from "@/content/sources";

function linkFor(id: SourceId, name?: string) {
  const s = getSource(id);
  return { sourceId: id, name: name ?? s.title, year: s.year, url: s.url ?? "" };
}

// Schlüsseldokumente (Reihenfolge = documents.items).
export const DOCUMENT_LINKS = [
  linkFor("humanist-manifesto-1"),
  linkFor("humanist-manifesto-2"),
  linkFor("humanist-manifesto-3"),
  linkFor("amsterdam-declaration", "Amsterdam Declaration"),
  linkFor("udhr-1948"),
];

// Quellen-Kacheln (Reihenfolge = sources.items).
export const SOURCE_LINKS = [
  linkFor("org-humanists-international"),
  linkFor("org-aha"),
  linkFor("org-gbs"),
  linkFor("org-pew-religion", "Pew Research Center"),
  linkFor("udhr-1948", "UN – Menschenrechte"),
];

/** Weiterlesen-Link unter dem Ethik-Kapitel. */
export const ETHICS_SOURCE_LINK = linkFor("org-gbs");
