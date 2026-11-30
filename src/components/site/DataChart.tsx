import { useEffect, useRef, useState } from "react";
import { DATA_BY_YEAR, DATA_YEARS } from "@/content/pew";

export function DataChart({
  regions,
  caption,
  source,
  chooseYear,
  changeLabel,
  unit,
}: {
  regions: string[];
  caption: string;
  source: string;
  chooseYear: string;
  changeLabel: string;
  unit: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const rafRef = useRef(0);
  const displayRef = useRef<number[]>(regions.map(() => 0));
  const [display, setDisplay] = useState<number[]>(() => regions.map(() => 0));
  const [year, setYear] = useState<2010 | 2020>(2020);

  const setBoth = (vals: number[]) => {
    displayRef.current = vals;
    setDisplay(vals);
  };

  // Tweent die Balken/Zahlen von `from` zu `target` (Reduced-Motion → sofort).
  const tween = (from: number[], target: number[]) => {
    window.cancelAnimationFrame(rafRef.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setBoth(target);
      return;
    }
    const t0 = performance.now();
    const dur = 800;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - (1 - p) * (1 - p); // easeOutQuad
      setBoth(target.map((v, i) => from[i] + (v - from[i]) * e));
      if (p < 1) rafRef.current = window.requestAnimationFrame(step);
    };
    rafRef.current = window.requestAnimationFrame(step);
  };

  // Beim Sichtbarwerden von 0 auf die Werte des aktiven Jahres hochzählen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        obs.disconnect();
        tween(
          regions.map(() => 0),
          DATA_BY_YEAR[year],
        );
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      window.cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectYear = (y: 2010 | 2020) => {
    if (y === year) return;
    setYear(y);
    tween(displayRef.current, DATA_BY_YEAR[y]);
  };

  return (
    <figure ref={ref} className="border-y border-border py-6">
      <figcaption className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <span className="font-text text-base text-foreground">{caption}</span>
        <div role="group" aria-label={chooseYear} className="flex items-center gap-3">
          {DATA_YEARS.map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => selectYear(y)}
              aria-pressed={y === year}
              className={`text-sm tabular-nums underline underline-offset-4 transition-colors ${
                y === year
                  ? "font-semibold text-foreground decoration-foreground/60"
                  : "text-muted-foreground decoration-transparent hover:text-foreground"
              }`}
            >
              {y}
            </button>
          ))}
        </div>
      </figcaption>

      <p className="mb-3 text-right text-[11px] tabular-nums text-muted-foreground">
        Δ {changeLabel}
      </p>

      <div className="space-y-4">
        {regions.map((region, i) => {
          const v = display[i] ?? 0;
          const delta = DATA_BY_YEAR[2020][i] - DATA_BY_YEAR[2010][i];
          return (
            <div
              key={region}
              className="grid grid-cols-[6rem_1fr_2.2rem_2.4rem] items-center gap-2 sm:grid-cols-[8rem_1fr_2.6rem_2.8rem] sm:gap-3"
            >
              <span className="truncate text-sm text-muted-foreground">{region}</span>
              <div className="h-2 bg-secondary">
                <div className="h-full bg-primary" style={{ width: `${v}%` }} />
              </div>
              <span className="text-right font-serif text-sm tabular-nums text-foreground">
                {Math.round(v)}
                {unit}
              </span>
              <span className="text-right text-xs tabular-nums text-muted-foreground">
                +{delta}
              </span>
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">{source}</p>
    </figure>
  );
}
