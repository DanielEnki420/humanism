import { useEffect, useRef, useState } from "react";
import {
  DATA_YEARS,
  PEW_REGION_IDS,
  PEW_UNAFFILIATED,
  deltaPoints,
  valuesFor,
  type DataYear,
  type PewRegionId,
} from "@/content/pew";

/**
 * Balkendiagramm der religiös Ungebundenen. Die Werte stehen schon im Server-HTML,
 * damit die Zahlen auch ohne JavaScript stimmen; nur der Jahreswechsel wird animiert.
 * Für Screenreader gibt es dieselben Zahlen als Tabelle.
 */
export function DataChart({
  regions,
  caption,
  source,
  chooseYear,
  changeLabel,
  regionLabel,
  unit,
}: {
  regions: Record<PewRegionId, string>;
  caption: string;
  source: string;
  chooseYear: string;
  changeLabel: string;
  regionLabel: string;
  unit: string;
}) {
  const rafRef = useRef(0);
  const [year, setYear] = useState<DataYear>(2020);
  const [display, setDisplay] = useState<number[]>(() => valuesFor(2020));
  const displayRef = useRef<number[]>(display);

  const setBoth = (vals: number[]) => {
    displayRef.current = vals;
    setDisplay(vals);
  };

  useEffect(() => () => window.cancelAnimationFrame(rafRef.current), []);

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

  const selectYear = (y: DataYear) => {
    if (y === year) return;
    setYear(y);
    tween(displayRef.current, valuesFor(y));
  };

  return (
    <figure className="border-y border-border py-6">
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

      <div aria-hidden="true">
        <p className="mb-3 text-right text-[11px] tabular-nums text-muted-foreground">
          Δ {changeLabel}
        </p>

        <div className="space-y-4">
          {PEW_REGION_IDS.map((id, i) => {
            const v = display[i] ?? 0;
            return (
              <div
                key={id}
                data-region={id}
                className="grid grid-cols-[6rem_1fr_2.2rem_2.4rem] items-center gap-2 sm:grid-cols-[8rem_1fr_2.6rem_2.8rem] sm:gap-3"
              >
                <span className="truncate text-sm text-muted-foreground">{regions[id]}</span>
                <div className="h-2 bg-secondary">
                  <div className="h-full bg-primary" style={{ width: `${v}%` }} />
                </div>
                <span className="text-right font-serif text-sm tabular-nums text-foreground">
                  {Math.round(v)}
                  {unit}
                </span>
                <span className="text-right text-xs tabular-nums text-muted-foreground">
                  +{deltaPoints(id)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <table className="sr-only">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">{regionLabel}</th>
            {DATA_YEARS.map((y) => (
              <th key={y} scope="col">
                {y}
              </th>
            ))}
            <th scope="col">Δ {changeLabel}</th>
          </tr>
        </thead>
        <tbody>
          {PEW_REGION_IDS.map((id) => (
            <tr key={id}>
              <th scope="row">{regions[id]}</th>
              {DATA_YEARS.map((y) => (
                <td key={y}>
                  {Math.round(PEW_UNAFFILIATED[id][y])}
                  {unit}
                </td>
              ))}
              <td>+{deltaPoints(id)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">{source}</p>
    </figure>
  );
}
