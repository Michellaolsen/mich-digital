import { motion } from "motion/react";
import { Globe, Palette, Plane, Check } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";

const services = [
  { n: "01", icon: Globe, title: "Dit digitale visitkort", text: "En flot, professionel hjemmeside, der præsenterer din virksomhed og gør det nemt for kunderne at finde dig. Perfekt til mindre virksomheder, selvstændige og lokale erhvervsdrivende.", perks: ["Hurtig udvikling", "Mobilvenligt design", "Professionelt udtryk", "Overskuelig løsning"], cta: "Få dit digitale visitkort", cls: "bg-card", badge: "bg-primary text-primary-foreground" },
  { n: "02", icon: Palette, title: "Design med personlighed", text: "Din virksomhed er unik. Det skal din hjemmeside også være. Jeg skaber digitale løsninger, der afspejler din personlighed og giver dig et visuelt twist, som konkurrenterne ikke har.", perks: ["Kreativt UI-design", "Fokus på brugervenlighed", "Visuel identitet", "Gennemtænkte brugeroplevelser"], cta: "Lad os finde dit twist", cls: "bg-ink text-ink-foreground", badge: "bg-secondary text-secondary-foreground" },
  { n: "03", icon: Plane, title: "Visuelt indhold fra nye vinkler", text: "Med min DJI-drone skaber jeg flotte videooptagelser, der giver hjemmesiden et ekstra løft. Forestil dig, at kunderne mødes af levende billeder af din virksomhed, dine omgivelser eller dine produkter.", perks: ["Dronevideoer", "Stemningsfulde optagelser", "Unikt visuelt indhold", "En mere levende hjemmeside"], cta: "Gør din hjemmeside levende", cls: "bg-teal-soft", badge: "bg-ink text-ink-foreground" },
];

export function Services() {
  return (
    <section id="ydelser" className="bg-muted px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>Hvad kan jeg hjælpe med?</Eyebrow>
          <h2 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">Din virksomhed fortjener mere end <span className="text-gradient">bare en hjemmeside.</span></h2>
        </Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <motion.article whileHover={{ y: -10, rotate: i === 1 ? 0 : i === 0 ? -1 : 1 }} className={`flex h-full flex-col rounded-[2rem] border border-border p-8 shadow-soft ${s.cls}`}>
                <div className="flex items-center justify-between">
                  <span className={`grid size-14 place-items-center rounded-2xl ${s.badge}`}><s.icon aria-hidden /></span>
                  <span className="font-display text-5xl font-extrabold opacity-20">{s.n}</span>
                </div>
                <h3 className="mt-6 text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 leading-relaxed opacity-80">{s.text}</p>
                <ul className="mt-6 space-y-2">
                  {s.perks.map((p) => <li key={p} className="flex items-center gap-2 text-sm font-medium"><Check className="size-4 text-primary" aria-hidden />{p}</li>)}
                </ul>
                <a href="#kontakt" className="mt-8 inline-flex items-center gap-2 self-start font-semibold underline decoration-primary decoration-2 underline-offset-4 hover:text-primary">{s.cta} →</a>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
