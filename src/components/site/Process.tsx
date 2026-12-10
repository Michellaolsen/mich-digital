import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Reveal, Eyebrow } from "./Reveal";

const steps = [
  { e: "❤️", t: "Vi lærer hinanden at kende", d: "Jeg lærer din virksomhed, dine ønsker og din målgruppe at kende." },
  { e: "💡", t: "Vi finder den gode idé", d: "Jeg omsætter dine behov til et kreativt og brugervenligt designkoncept." },
  { e: "⚡", t: "AI sætter turbo på", d: "Jeg bruger AI til at effektivisere udviklingen uden at gå på kompromis med designet." },
  { e: "🚀", t: "Vi finpudser og går live", d: "Vi gennemgår resultatet, tester relevante dele og gør hjemmesiden klar til dine kunder." },
];
const questions = ["Hvem besøger hjemmesiden?", "Hvad leder de efter?", "Hvad skal de kunne gøre?", "Hvordan gør vi det enkelt?"];

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  return (
    <section id="proces" className="px-4 py-24">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>UX-tilgangen</Eyebrow>
          <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">Flot design er godt. <span className="text-gradient">Design, der virker, er bedre.</span></h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Jeg tror ikke på, at den bedste hjemmeside er den med flest funktioner. Jeg tror på hjemmesider, der gør det nemt for mennesker at finde det, de leder efter. Derfor starter jeg med at forstå din virksomhed og dine kunder.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {questions.map((q, i) => (
              <span key={q} className={`rounded-full px-4 py-2 font-hand text-xl ${i % 2 ? "bg-teal-soft" : "bg-pink-soft"}`}>{q}</span>
            ))}
          </div>
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground">Jeg omsætter brugerbehov til intuitive digitale løsninger og inddrager gerne brugertest, så designbeslutningerne bygger på mere end mavefornemmelser.</p>
        </Reveal>
        <ol ref={ref} className="relative space-y-10 pl-16">
          <div className="absolute left-6 top-2 h-[calc(100%-1rem)] w-1 rounded-full bg-border" aria-hidden />
          <motion.div style={{ scaleY }} className="absolute left-6 top-2 h-[calc(100%-1rem)] w-1 origin-top rounded-full bg-brand" aria-hidden />
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.05}>
              <li className="relative">
                <span className="absolute -left-16 grid size-12 place-items-center rounded-full border-4 border-background bg-card text-xl shadow-soft">{s.e}</span>
                <p className="text-sm font-bold text-primary">0{i + 1}</p>
                <h3 className="text-2xl font-bold">{s.t}</h3>
                <p className="mt-2 text-muted-foreground">{s.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
