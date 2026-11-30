// Seitenweite Konstanten: Adressen, Schlüssel und lokalisierte Meta-Angaben.
import type { Lang } from "@/lib/i18n";

export const GITHUB_URL = "https://github.com/DanielEnki420/humanism";

// Einziges Domain-Stellrad: steuert canonical, og:url, og:image & hreflang.
// Bei eigener Domain hier (und nur hier) ändern.
export const SITE_URL = "https://humanism.lovable.app";

// Kontaktformular läuft über Web3Forms (kostenlos, kein Konto).
// Zugangs-Schlüssel auf web3forms.com holen und hier eintragen:
export const CONTACT_ACCESS_KEY = "7b90faea-d8bb-4b29-af97-3e67a714b8d1";

export const LOCALIZED_META: Record<
  Lang,
  {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    ogLocale: string;
    image: string;
    imageAlt: string;
  }
> = {
  de: {
    title: "Säkularer Humanismus – eine Einführung",
    description:
      "Eine Einführung in den säkularen Humanismus: Prinzipien, Ethik ohne Gott, Ideengeschichte und Zahlen, mit geprüften Quellen.",
    ogTitle: "Säkularer Humanismus",
    ogDescription:
      "Eine Einführung in den säkularen Humanismus: Prinzipien, Ethik ohne Gott, Ideengeschichte und Zahlen, mit geprüften Quellen.",
    ogLocale: "de_DE",
    image: "/og-image-de.png",
    imageAlt: "Humanitas – Säkularer Humanismus: Vernunft, Wissenschaft, Mitgefühl",
  },
  en: {
    title: "Secular Humanism – An Introduction",
    description:
      "An introduction to secular humanism: principles, ethics without God, the history of ideas and the numbers, with checked sources.",
    ogTitle: "Secular Humanism",
    ogDescription:
      "An introduction to secular humanism: principles, ethics without God, the history of ideas and the numbers, with checked sources.",
    ogLocale: "en_US",
    image: "/og-image-en.png",
    imageAlt: "Humanitas – Secular Humanism: Reason, Science, Compassion",
  },
  it: {
    title: "Umanesimo laico – un'introduzione",
    description:
      "Un'introduzione all'umanesimo laico: principi, etica senza Dio, storia delle idee e numeri, con fonti verificate.",
    ogTitle: "Umanesimo Laico",
    ogDescription:
      "Un'introduzione all'umanesimo laico: principi, etica senza Dio, storia delle idee e numeri, con fonti verificate.",
    ogLocale: "it_IT",
    image: "/og-image-it.png",
    imageAlt: "Humanitas – Umanesimo Laico: Ragione, Scienza, Compassione",
  },
};

export function isLang(value: unknown): value is Lang {
  return value === "de" || value === "en" || value === "it";
}
