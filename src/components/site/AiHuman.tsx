import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal, Eyebrow } from "./Reveal";

const ai = ["Hurtig udvikling", "Effektive processer", "Lavere omkostninger", "Moderne teknologi"];
const me = ["Kreativitet", "UX-ekspertise", "Menneskelig forståelse", "Designfaglighed"];

export function AiHuman() {
  const [merged, setMerged] = useState(false);
  const reduce = useReducedMotion();
  return (
    <section id="tilgang" className="px-4 py-24">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <Eyebrow>Min tilgang</Eyebrow>
          <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            AI er hurtig. <span className="text-gradient">Jeg ved, hvad der virker.</span>
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>AI har ændret måden, vi kan skabe hjemmesider på. Og det synes jeg faktisk er ret fantastisk.</p>
            <p>Jeg bruger AI til at effektivisere udviklingen, så du slipper for at betale for unødvendigt mange udviklingstimer.</p>
            <p>Men en god hjemmeside handler om meget mere end kode. <strong className="text-foreground">Den handler om mennesker.</strong></p>
            <p>Derfor kombinerer jeg AI med min viden om UX, UI og digitalt design. Jeg undersøger dine kunders behov, designer intuitive brugeroplevelser og skaber hjemmesider, der ikke bare ser flotte ud, men også fungerer i praksis.</p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative rounded-[2.5rem] border border-border bg-card p-6 shadow-soft sm:p-8">
            <div className="grid grid-cols-2 gap-4">
              {[{ t: "AI ⚡", items: ai, cls: "bg-teal-soft", x: 30 }, { t: "Mig ❤️", items: me, cls: "bg-pink-soft", x: -30 }].map((side) => (
                <motion.div
                  key={side.t}
                  animate={reduce ? {} : { x: merged ? side.x : 0, scale: merged ? 0.96 : 1 }}
                  transition={{ type: "spring", stiffness: 120, damping: 14 }}
                  className={`rounded-3xl p-5 ${side.cls}`}
                >
                  <h3 className="mb-4 text-2xl font-bold">{side.t}</h3>
                  <ul className="space-y-2 text-sm font-medium">
                    {side.items.map((i) => <li key={i}>• {i}</li>)}
                  </ul>
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={false}
              animate={{ opacity: merged ? 1 : 0, scale: merged ? 1 : 0.7 }}
              className="pointer-events-none absolute inset-x-8 top-1/2 -translate-y-1/2 rounded-3xl bg-brand p-6 text-center text-2xl font-extrabold text-primary-foreground shadow-pop"
              aria-live="polite"
            >
              {merged && "✨ Digital magi, der giver mening."}
            </motion.div>
            <button
              type="button"
              onClick={() => setMerged(!merged)}
              className="mt-6 w-full rounded-full bg-ink px-6 py-3 font-semibold text-ink-foreground transition-colors hover:bg-primary"
            >
              {merged ? "Skil dem ad igen" : "Lad dem mødes →"}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
