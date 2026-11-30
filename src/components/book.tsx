// Bausteine des Buch-Layouts: Kapitel, Abschnitte, Zitate, Faksimiles, Fußnoten.
import type { ReactNode } from "react";
import type { Segment } from "@/lib/i18n";
import { LogoMark } from "@/lib/brand";
import { FACSIMILE_SIZES } from "@/components/book-constants";

/** Rendert Textsegmente; hervorgehobene (`em`) Teile mit eigener Klasse. */
export function RichText({ segments, em = "text-primary" }: { segments: Segment[]; em?: string }) {
  return (
    <>
      {segments.map((seg, i) =>
        seg.em ? (
          <span key={i} className={em}>
            {seg.t}
          </span>
        ) : (
          <span key={i}>{seg.t}</span>
        ),
      )}
    </>
  );
}

/**
 * Ein Kapitel im Buch-Raster: links schmale Randspalte mit Ziffer & Kapitelname,
 * rechts Überschrift, Einleitung und Inhalt. Mobil stehen Ziffer & Name in einer Zeile darüber.
 */
export function Chapter({
  id,
  num,
  label,
  heading,
  intro,
  children,
}: {
  id: string;
  num?: string;
  label: string;
  heading: ReactNode;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-4 px-6 py-16 sm:py-20 md:grid-cols-[9rem_minmax(0,1fr)]">
        <div className="flex items-baseline gap-3 md:block md:pt-2">
          {num && <p className="font-serif text-xl text-gold tabular-nums md:text-2xl">{num}</p>}
          <p className="text-sm text-muted-foreground md:mt-1">{label}</p>
        </div>
        <div className="min-w-0">
          <h2 className="max-w-[26ch] font-serif text-3xl font-medium leading-tight sm:text-[2.25rem]">
            {heading}
          </h2>
          {intro && <p className="prose-text mt-5 max-w-[62ch] text-foreground/85">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

/** Zitat im Lesefluss: eingerückt, mit Haarlinie links und Namen darunter. */
export function PullQuote({
  text,
  author,
  source,
}: {
  text: string;
  author: string;
  source: string;
}) {
  return (
    <figure className="mt-14 max-w-[56ch] border-l border-foreground/25 pl-6">
      <blockquote className="font-text text-2xl italic leading-snug text-foreground">
        {text}
      </blockquote>
      <figcaption className="mt-3 text-sm text-muted-foreground">
        {author}, <cite className="not-italic">{source}</cite>
      </figcaption>
    </figure>
  );
}

/** Gemeinfreier Scan als Beleg, selbst gehostet; im hellen Modus auf das Papier gedruckt. */
export function Facsimile({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const [width, height] = FACSIMILE_SIZES[src] ?? [];
  return (
    <figure className="mt-6 max-w-[15rem]">
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="h-auto w-full border border-border grayscale mix-blend-multiply dark:opacity-85 dark:mix-blend-normal"
      />
      <figcaption className="mt-2 text-xs leading-snug text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

/** Unterabschnitt innerhalb eines Kapitels, mit eigenem Anker. */
export function Section({
  id,
  title,
  intro,
  children,
}: {
  id?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section id={id} className="mt-16 scroll-mt-24 border-t border-border pt-10">
      <h3 className="font-serif text-2xl font-medium">{title}</h3>
      {intro && <p className="prose-text mt-3 max-w-[62ch] text-foreground/85">{intro}</p>}
      {children}
    </section>
  );
}

/** Quellen-Fußnote unter einem Faktenblock, optional mit Weiterlesen-Link. */
export function SourceNote({
  label,
  text,
  linkUrl,
  linkLabel,
}: {
  label: string;
  text: string;
  linkUrl?: string;
  linkLabel?: string;
}) {
  return (
    <p className="mt-10 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
      <span className="font-medium text-foreground/70">{label}:</span> {text}
      {linkUrl && (
        <>
          {" "}
          <a
            href={linkUrl}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-dotted underline-offset-2 hover:text-foreground"
          >
            {linkLabel} ↗
          </a>
        </>
      )}
    </p>
  );
}

/** Markenzeichen in Kopf- und Fußzeile: Logo „Mensch und Buch" (Pendant zur Favicon). */
export function BrandMark() {
  return <LogoMark className="h-7 w-7 text-primary" strokeWidth={2.6} />;
}
