import { useState } from "react";
import { Check, Crown, Footprints, Gift, PawPrint, RotateCcw, Sparkles, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "./Reveal";

const questions = [
  { q: "Hvornår har jeg fødselsdag?", options: ["Nytårsaften", "Juleaften", "Mortens aften", "Fastelavn"], answer: "Juleaften", reveal: "Jeg har fødselsdag juleaften – dobbelt op på fest!", icon: Gift, color: "bg-pink-soft" },
  { q: "Hvad er mit yndlingsdyr?", options: ["Gorilla", "Næbdyr", "Tapir", "Dovendyr"], answer: "Tapir", reveal: "Mit yndlingsdyr er en tapir. Team tapir!", icon: PawPrint, color: "bg-teal-soft" },
  { q: "Hvem er min far nabo til?", options: ["Kongen og dronningen", "Statsministeren", "Pia Olsen Dyhr", "Lars Ulrich"], answer: "Kongen og dronningen", reveal: "Min far er nabo til kongen og dronningen. Ret royalt!", icon: Crown, color: "bg-teal-soft" },
  { q: "Hvad har jeg angst for?", options: ["Edderkopper", "Klovne", "Strømper", "Balloner"], answer: "Strømper", reveal: "Jeg har angst for strømper. Ja, virkelig.", icon: Footprints, color: "bg-pink-soft" },
];

export function FunFacts() {
  const reduce = useReducedMotion();
  const [picked, setPicked] = useState<Record<number, string>>({});
  const answered = Object.keys(picked).length;
  const score = questions.filter((item, i) => picked[i] === item.answer).length;

  return (
    <div className="mx-auto mt-20 max-w-6xl border-t border-border pt-12">
      <Reveal>
        <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <h3 className="flex items-center gap-3 text-3xl font-extrabold">
            <Sparkles className="size-7 shrink-0 text-primary" aria-hidden />
            Hvor godt kender du mig?
          </h3>
          <span className="font-hand text-2xl text-muted-foreground md:-rotate-3">Tag den lille quiz og gæt løs!</span>
        </div>
      </Reveal>
      <ul className="grid gap-5 sm:grid-cols-2">
        {questions.map(({ q, options, answer, reveal, icon: Icon, color }, index) => {
          const choice = picked[index];
          return (
            <li key={q}>
              <Reveal delay={reduce ? 0 : index * 0.08} className="h-full">
                <div className={`relative h-full rounded-lg border border-foreground/10 p-6 shadow-soft ${color}`}>
                  <span aria-hidden className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-6 border border-border bg-card/80" />
                  <div className="mb-4 flex items-center justify-between">
                    <Icon className="size-8 text-foreground" strokeWidth={1.5} aria-hidden />
                    <span className="font-hand text-2xl text-muted-foreground" aria-hidden>0{index + 1}</span>
                  </div>
                  <h4 className="mb-4 text-xl font-bold">{q}</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {options.map((option) => {
                      const isAnswer = option === answer;
                      const state = !choice ? "bg-card hover:border-primary" : isAnswer ? "bg-secondary text-secondary-foreground border-secondary" : option === choice ? "bg-primary text-primary-foreground border-primary" : "bg-card opacity-60";
                      return (
                        <motion.button
                          key={option}
                          type="button"
                          disabled={Boolean(choice)}
                          whileTap={reduce || choice ? {} : { scale: 0.96 }}
                          onClick={() => setPicked((prev) => ({ ...prev, [index]: option }))}
                          className={`flex min-h-11 items-center justify-center gap-1.5 rounded-md border border-foreground/10 px-3 py-2 text-sm font-semibold transition-colors ${state}`}
                        >
                          {choice && isAnswer && <Check className="size-4 shrink-0" aria-hidden />}
                          {choice === option && !isAnswer && <X className="size-4 shrink-0" aria-hidden />}
                          {option}
                        </motion.button>
                      );
                    })}
                  </div>
                  {choice && (
                    <motion.p initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-4 text-base leading-relaxed" role="status">
                      <strong>{choice === answer ? "Rigtigt! " : "Næ-æh! "}</strong>{reveal}
                    </motion.p>
                  )}
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
      {answered === questions.length && (
        <div className="mt-8 flex flex-wrap items-center gap-4" role="status">
          <p className="font-hand text-3xl">Du fik {score} ud af {questions.length} rigtige {score === questions.length ? "– du kender mig allerede! 💗" : "– nu kender du mig lidt bedre 😉"}</p>
          <button type="button" onClick={() => setPicked({})} className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-4 py-2 text-sm font-semibold hover:border-primary">
            <RotateCcw className="size-4" aria-hidden /> Prøv igen
          </button>
        </div>
      )}
    </div>
  );
}
