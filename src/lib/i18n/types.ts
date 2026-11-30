// Typen und Sprachliste für die mehrsprachigen Inhalte (DE / EN / IT).

import type { PewRegionId } from "@/content/pew";

export const LANGUAGES = ["de", "en", "it"] as const;
export type Lang = (typeof LANGUAGES)[number];

export const LANGUAGE_LABELS: Record<Lang, string> = {
  de: "DE",
  en: "EN",
  it: "IT",
};

/** Textsegment – `em: true` markiert ein hervorgehobenes Wort. */
export type Segment = { t: string; em?: boolean };

export type PrincipleText = { title: string; text: string };

export type TimelineItem = {
  year: string;
  title: string;
  text: string;
  figure?: { src: string; alt: string; caption: string };
};
export type ReadingItem = { author: string; title: string; year: string; note: string };
export type ObjectionItem = { claim: string; answer: string; source?: string };
export type TitledItem = { title: string; text: string };
export type EthicsItem = { title: string; text: string; example: string };
export type TermItem = { term: string; def: string };
export type QuizItem = {
  statement: string;
  options: string[];
  correct: number;
  explanation: string;
};

export type Translation = {
  meta: { title: string; description: string };
  nav: {
    idea: string;
    principles: string;
    foundation: string;
    science: string;
    ethics: string;
    distinctions: string;
    history: string;
    documents: string;
    data: string;
    objections: string;
    glossary: string;
  };
  hero: {
    badge: string;
    title: Segment[];
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    byline: string;
  };
  mission: { label: string; statement: Segment[]; note: string };
  idea: { label: string; heading: string; lead: Segment[]; body: string };
  principles: { label: string; heading: string; intro: string; items: PrincipleText[] };
  foundation: {
    label: string;
    quote: Segment[];
    cards: { k: string; v: string }[];
  };
  science: {
    label: string;
    heading: string;
    intro: string;
    items: TitledItem[];
    source: string;
  };
  ethics: {
    label: string;
    heading: string;
    intro: string;
    items: EthicsItem[];
    source: string;
  };
  distinctions: {
    label: string;
    heading: string;
    intro: string;
    affirmLabel: string;
    affirmText: string;
    items: TitledItem[];
  };
  disputes: { label: string; heading: string; intro: string; items: TitledItem[] };
  history: { label: string; heading: string; intro: string; items: TimelineItem[] };
  documents: {
    label: string;
    heading: string;
    intro: string;
    items: { name?: string; desc: string }[];
  };
  data: {
    label: string;
    heading: string;
    intro: string;
    chartCaption: string;
    chooseYear: string;
    changeLabel: string;
    worldNote: string;
    chartSource: string;
    unit: string;
    regionLabel: string;
    regions: Record<PewRegionId, string>;
  };
  objections: { heading: string; intro: string; items: ObjectionItem[] };
  quiz: {
    label: string;
    heading: string;
    intro: string;
    questionLabel: string;
    next: string;
    restart: string;
    resultLabel: string;
    items: QuizItem[];
  };
  glossary: { label: string; heading: string; intro: string; items: TermItem[] };
  reading: { label: string; heading: string; intro: string; items: ReadingItem[] };
  quotes: { text: string; author: string; source: string }[];
  sources: {
    label: string;
    heading: string;
    intro: string;
    items: { name?: string; desc: string }[];
  };
  footer: {
    tagline: string;
    topicsLabel: string;
    referenceLabel: string;
    projectLabel: string;
    sourceLink: string;
    copyright: string;
    madeWith: string;
    colophonLabel: string;
    colophon: string;
  };
  ui: {
    toggleTheme: string;
    toggleLanguage: string;
    menuOpen: string;
    menuClose: string;
    navLabel: string;
    sourceLabel: string;
    sourceLinkLabel: string;
    skipToContent: string;
    contents: string;
  };
  legal: {
    impressumLabel: string;
    privacyLabel: string;
    disclaimer: string;
    impressum: { heading: string; blocks: { title: string; lines: string[] }[] };
    privacy: { heading: string; updated: string; blocks: { title: string; body: string }[] };
  };
  contact: {
    label: string;
    heading: string;
    intro: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    consent: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
    notConfigured: string;
  };
};
