import { motion, useReducedMotion } from "motion/react";
import { Reveal, Eyebrow } from "./Reveal";
import { FunFacts } from "./FunFacts";
import smile from "@/assets/about_smile.jpg";
import pattern from "@/assets/about_pattern.png";
import event from "@/assets/about_event.png";

const badges = ["🎓 Kandidat fra ITU med UX-specialisering", "💡 Hundredvis af kreative projekter", "❤️ Lokalt engagement og personlig service"];

export function About() {
  const reduce = useReducedMotion();
  return (
    <section id="om-mig" className="overflow-hidden bg-muted px-4 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
        <div className="relative mx-auto h-[520px] w-full max-w-md">
          <div aria-hidden className="animate-blob absolute inset-6 bg-brand opacity-90" />
          <motion.figure whileHover={reduce ? {} : { rotate: 0, scale: 1.03 }} className="absolute left-0 top-0 w-[62%] -rotate-3 overflow-hidden rounded-[2rem] border-8 border-card shadow-pop">
            <img src={event} alt="Mig ved en stand for Koncern IT i Københavns Kommune" loading="lazy" width={800} height={1095} className="aspect-[3/4] w-full object-cover" />
          </motion.figure>
          <motion.figure whileHover={reduce ? {} : { rotate: 0, scale: 1.05 }} className="absolute right-0 top-10 w-[46%] rotate-6 overflow-hidden rounded-full border-8 border-card shadow-soft">
            <img src={pattern} alt="Portræt af mig foran et mønstret vægudsmykning" loading="lazy" width={200} height={200} className="aspect-square w-full object-cover" />
          </motion.figure>
          <motion.figure whileHover={reduce ? {} : { rotate: 0, scale: 1.04 }} className="absolute bottom-0 right-6 w-[52%] rotate-2 overflow-hidden rounded-[45%_55%_50%_50%/55%_45%_55%_45%] border-8 border-card shadow-pop">
            <img src={smile} alt="Smilende portræt af mig" loading="lazy" width={800} height={813} className="aspect-square w-full object-cover" />
          </motion.figure>
          <span className="absolute bottom-24 left-4 -rotate-12 font-hand text-3xl text-primary" aria-hidden>hej med dig! ♥</span>
        </div>

        <Reveal>
          <Eyebrow>Om mig</Eyebrow>
          <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl">Lidt om mig, der sidder <span className="text-gradient">bag skærmen</span> 👋</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>Jeg er 32 år, mor til snart tre og kæreste med den dejligste mand, som jeg er i gang med at bygge nyt hus med i Solrød. Og så er jeg ret vild med at skabe digitale oplevelser, der gør en forskel.</p>
            <p>Jeg har en bachelor i digital konceptudvikling og en kandidat i Digital Design og Interaktive Teknologier fra IT-Universitetet i København, hvor jeg har specialiseret mig i UX.</p>
            <p>Men min interesse for design stopper ikke ved eksamensbeviserne. Ud over projekter for blandt andre PwC, Novo Nordisk og Ørsted har jeg hundredvis af private projekter i bagagen, fordi jeg simpelthen ikke kan lade være med at få idéer, eksperimentere og skabe nye ting.</p>
            <p>Jeg arbejder personligt, lokalt og med hjertet.</p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-3">
            {badges.map((b) => <li key={b} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold shadow-soft">{b}</li>)}
          </ul>
        </Reveal>
      </div>
      <FunFacts />
    </section>
  );
}
