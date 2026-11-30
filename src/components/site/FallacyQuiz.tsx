import { useState } from "react";
import { ArrowRight, Check, RotateCw, X } from "lucide-react";
import type { Translation } from "@/lib/i18n";

export function FallacyQuiz({ quiz }: { quiz: Translation["quiz"] }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = quiz.items.length;
  const item = quiz.items[index];

  const choose = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === item.correct) setScore((s) => s + 1);
  };
  const next = () => {
    if (index + 1 < total) {
      setIndex(index + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };
  const restart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="mt-10 max-w-xl border-y border-border py-8">
        <p className="font-serif text-5xl font-medium text-primary">
          {score}
          <span className="text-muted-foreground">/{total}</span>
        </p>
        <p className="mt-2 text-sm text-muted-foreground">{quiz.resultLabel}</p>
        <button
          type="button"
          onClick={restart}
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground"
        >
          <RotateCw className="h-4 w-4" strokeWidth={1.8} />
          {quiz.restart}
        </button>
      </div>
    );
  }

  return (
    <div className="mt-10 max-w-xl border-y border-border py-8">
      <p className="text-sm text-muted-foreground">
        {quiz.questionLabel} {index + 1}/{total}
      </p>
      <p className="mt-3 font-text text-xl leading-snug text-foreground">{item.statement}</p>

      <div className="mt-6 space-y-2.5">
        {item.options.map((opt, i) => {
          const isCorrect = i === item.correct;
          const isChosen = selected === i;
          let cls = "border-border bg-background hover:bg-secondary";
          if (selected !== null) {
            if (isCorrect) cls = "border-primary/40 bg-primary/10";
            else if (isChosen) cls = "border-destructive/40 bg-destructive/10";
            else cls = "border-border bg-background opacity-60";
          }
          return (
            <button
              key={opt}
              type="button"
              onClick={() => choose(i)}
              disabled={selected !== null}
              className={`flex w-full items-center justify-between gap-3 border px-4 py-3 text-left text-[0.95rem] text-foreground transition-colors ${cls}`}
            >
              <span>{opt}</span>
              {selected !== null && isCorrect && (
                <Check className="h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
              )}
              {selected !== null && isChosen && !isCorrect && (
                <X className="h-4 w-4 shrink-0 text-destructive" strokeWidth={2} />
              )}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="mt-5">
          <p
            role="status"
            aria-live="polite"
            className="border-l border-foreground/25 pl-4 font-text text-base leading-relaxed text-foreground/85"
          >
            {item.explanation}
          </p>
          <button
            type="button"
            onClick={next}
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-foreground underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground"
          >
            {quiz.next}
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>
      )}
    </div>
  );
}
