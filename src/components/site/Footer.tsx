import { ArrowRight, MessageCircleHeart } from "lucide-react";
const quotes = ["Godt design behøver ikke koste en formue", "Teknologi er smart. Mennesker er vigtigere", "Lidt AI. Masser af kreativitet", "En hjemmeside med personlighed"];
export function Marquee() {
  const row = [...quotes, ...quotes];
  return (
    <div className="overflow-hidden bg-brand py-5 text-primary-foreground" aria-hidden>
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-display text-2xl font-extrabold">
        {row.map((q, i) => <span key={i}>{q} ✦</span>)}
      </div>
    </div>
  );
}
const columns = [
  { title: "Hjemmesider", links: [["Digitalt visitkort", "#ydelser"], ["Design med personlighed", "#ydelser"], ["Priser", "#priser"]] },
  { title: "Visuelt indhold", links: [["Dronevideo", "#ydelser"], ["Konceptprojekter", "#portfolio"]] },
  { title: "Min tilgang", links: [["AI + mennesker", "#tilgang"], ["UX-processen", "#proces"]] },
  { title: "Mød mig", links: [["Om mig", "#om-mig"], ["Kontakt", "#kontakt"]] },
] as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_60%_70%_at_30%_50%,var(--pink-soft),transparent_70%),radial-gradient(ellipse_50%_70%_at_75%_50%,var(--teal-soft),transparent_70%)] opacity-80" />
      <div className="relative mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-8 py-20 lg:grid-cols-[auto_1fr_auto]">
          <h2 className="max-w-xl text-4xl font-extrabold leading-[1.05] sm:text-5xl">Lad os tage en snak om <span className="text-gradient">dit digitale projekt</span></h2>
          <div aria-hidden className="hidden h-px bg-brand lg:block" />
          <div className="max-w-xs">
            <p className="text-muted-foreground">Fortæl mig om din idé, så finder vi sammen en løsning, der passer til dig og dit budget.</p>
            <a href="#kontakt" className="group mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-pop transition-transform hover:-translate-y-0.5">
              <MessageCircleHeart className="size-5" aria-hidden /> Skriv til mig <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
          </div>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <p className="font-display text-2xl font-bold">MICH <span className="text-primary">Digital</span></p>
            <p className="mt-3 max-w-[16rem] font-hand text-xl text-muted-foreground">AI-hastighed. Menneskelig kreativitet. ♥</p>
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h3 className="font-sans text-sm font-semibold tracking-normal text-muted-foreground">{c.title}</h3>
              <ul className="mt-5 space-y-3">
                {c.links.map(([label, href]) => (
                  <li key={label}><a href={href} className="font-medium text-foreground transition-colors hover:text-primary">{label}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-border py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 MICH Digital</p>
          <p>Du driver din virksomhed. Jeg får den til at se fantastisk ud online.</p>
        </div>
      </div>
    </footer>
  );
}
