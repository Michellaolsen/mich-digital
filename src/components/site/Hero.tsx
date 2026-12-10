import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, MousePointer2, Sparkles } from "lucide-react";
import portrait from "@/assets/portrait_hero.png";

const words = ["Store idéer.", "Små budgetter.", "Smukke hjemmesider."];

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -80]);
  const y2 = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 60]);

  return (
    <section id="top" className="relative overflow-hidden px-4 pb-24 pt-36 md:pt-44">
      <motion.div style={{ y: y1 }} aria-hidden className="animate-blob absolute -left-24 top-24 size-80 bg-pink-soft blur-2xl" />
      <motion.div style={{ y: y2 }} aria-hidden className="animate-blob absolute -right-20 top-60 size-96 bg-teal-soft blur-2xl [animation-delay:-6s]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-6 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-sm font-medium text-ink-foreground">
            <Sparkles className="size-4 text-primary" aria-hidden /> AI-hastighed. Menneskelig kreativitet.
          </motion.p>
          <h1 className="text-5xl font-extrabold leading-[0.95] text-foreground sm:text-6xl lg:text-7xl">
            {words.map((w, i) => (
              <motion.span
                key={w}
                className={`block ${i === 2 ? "text-gradient pb-2" : ""}`}
                initial={reduce ? false : { opacity: 0, y: 50, rotate: 3 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: 0.15 + i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            ))}
          </h1>
          <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Jeg skaber kreative, brugervenlige hjemmesider til små og mellemstore virksomheder – og arbejder særligt gerne med små lokale virksomheder nær Solrød. Med AI som min kreative medspiller og UX-design som fundament får du en professionel hjemmeside, hurtigere og til en mere overkommelig pris.
          </motion.p>
          <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#kontakt" className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-pop transition-all hover:-translate-y-1 hover:scale-[1.02]">
              Lad os skabe din hjemmeside <span className="transition-transform group-hover:rotate-12">✨</span>
            </a>
            <a href="#portfolio" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-foreground px-7 py-4 font-semibold text-foreground transition-colors hover:bg-foreground hover:text-background">
              Se, hvad jeg kan <ArrowDown className="size-4" aria-hidden />
            </a>
          </motion.div>
        </div>

        <BrowserMockup />
      </div>
    </section>
  );
}

function BrowserMockup() {
  const reduce = useReducedMotion();
  const pop = (d: number) => ({
    initial: reduce ? false : { opacity: 0, scale: 0.6, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0 },
    transition: { delay: d, type: "spring" as const, stiffness: 160, damping: 16 },
  });
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <motion.div {...pop(0.3)} className="relative rotate-2 overflow-hidden rounded-[2rem] border border-border bg-card shadow-pop">
        <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
          <span className="size-3 rounded-full bg-primary" /><span className="size-3 rounded-full bg-secondary" /><span className="size-3 rounded-full bg-muted-foreground/40" />
          <span className="ml-3 h-5 flex-1 rounded-full bg-muted px-3 text-[10px] leading-5 text-muted-foreground">din-nye-hjemmeside.dk</span>
        </div>
        <div className="grid grid-cols-[1fr_1.1fr] gap-4 p-5">
          <div className="space-y-3 pt-2">
            <motion.div {...pop(0.6)} className="h-4 w-4/5 rounded-full bg-ink" />
            <motion.div {...pop(0.7)} className="h-4 w-3/5 rounded-full bg-brand" />
            <motion.div {...pop(0.8)} className="space-y-1.5 pt-2">
              <div className="h-2 rounded-full bg-muted" /><div className="h-2 rounded-full bg-muted" /><div className="h-2 w-2/3 rounded-full bg-muted" />
            </motion.div>
            <motion.div {...pop(0.95)} className="mt-4 inline-block rounded-full bg-primary px-4 py-2 text-[11px] font-semibold text-primary-foreground">Kontakt os</motion.div>
          </div>
          <motion.div {...pop(0.5)} className="relative aspect-[4/5] overflow-hidden rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-pink-soft">
            <img src={portrait} alt="Portræt af designeren bag MICH Digital" fetchPriority="high" className="size-full object-cover" width={534} height={534} />
          </motion.div>
        </div>
        <div className="grid grid-cols-3 gap-3 px-5 pb-5">
          {[0, 1, 2].map((i) => (
            <motion.div key={i} {...pop(1 + i * 0.1)} className={`h-16 rounded-2xl ${i === 1 ? "bg-teal-soft" : "bg-muted"}`} />
          ))}
        </div>
      </motion.div>
      <motion.div {...pop(1.3)} className="absolute -left-6 top-1/3 -rotate-6 rounded-2xl bg-secondary px-4 py-3 font-hand text-xl text-secondary-foreground shadow-soft">UX ✓</motion.div>
      <motion.div {...pop(1.45)} className="absolute -bottom-5 right-4 rotate-3 rounded-2xl bg-ink px-4 py-3 text-sm font-semibold text-ink-foreground shadow-soft">⚡ Bygget med AI + hjerte</motion.div>
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-1/2 text-foreground"
        initial={reduce ? false : { x: -120, y: 120, opacity: 0 }}
        animate={reduce ? { opacity: 1 } : { x: [-120, 40, -30, 60], y: [120, -40, 60, 20], opacity: 1 }}
        transition={{ duration: 6, delay: 1.2, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
      >
        <MousePointer2 className="size-7 fill-primary text-ink" />
      </motion.div>
    </div>
  );
}
