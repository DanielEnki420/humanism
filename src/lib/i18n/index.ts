// Mehrsprachige Inhalte (DE / EN / IT). Jede Sprache liegt in einer eigenen Datei;
// Faktenblöcke tragen eine Quellen-Fußnote.
import { de } from "./de";
import { en } from "./en";
import { it } from "./it";
import type { Lang, Translation } from "./types";

export * from "./types";

export const translations: Record<Lang, Translation> = { de, en, it };
