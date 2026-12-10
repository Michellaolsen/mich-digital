import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Scan } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import cafeImage from "@/assets/portfolio-cafe.webp.asset.json";
import craftImage from "@/assets/portfolio-carpentry-drone.webp.asset.json";
import studioImage from "@/assets/portfolio-studio.webp.asset.json";
import { Reveal, Eyebrow } from "./Reveal";

type Project = { id: string; name: string; kind: string; desc: string; idea: string[]; bg: string; image: string; alt: string; title: string; tag: string };
const projects: Project[] = [
  { id: "cafe", name: "Bønne & Bord", kind: "Lokal café", desc: "Varmt og indbydende design med menukort, åbningstider og stemningsfulde billeder i fokus.", idea: ["Menuen er synlig med det samme", "Store, varme billeder af kaffe og kage", "Kort og vejvisning ét klik væk"], bg: "bg-pink-soft", image: cafeImage.url, alt: "AI-genereret konceptbillede af cappuccino og kanelsnegl i en lys café", title: "Kaffe med kærlighed", tag: "Varm · Hyggelig" },
  { id: "craft", name: "Skarp Tømrer", kind: "Håndværksvirksomhed", desc: "Et professionelt digitalt visitkort med håndværket i fokus og en idé til dronevideo, der viser projekterne fra oven.", idea: ["Klar oversigt over opgaver", "Tilbudsknap altid tilgængelig", "Dronevideo af hus og terrasse som blikfang (konceptidé)"], bg: "bg-teal-soft", image: craftImage.url, alt: "AI-genereret konceptbillede af træhus og terrasse set fra en droneinspireret vinkel", title: "Solidt håndværk", tag: "Webdesign · Droneidé" },
  { id: "creative", name: "Studio Sol", kind: "Kreativ selvstændig", desc: "Et farverigt og personligt site med legende typografi, der viser personligheden frem.", idea: ["Legende, store overskrifter", "Personlig fortælling i centrum", "Galleri med hover-effekter"], bg: "bg-ink", image: studioImage.url, alt: "AI-genereret konceptbillede af et kreativt studie med kunsttryk og pensler", title: "Farver & idéer", tag: "Farverig · Personlig" },
];

export function Portfolio() {
  const [open, setOpen] = useState<Project | null>(null);
  const reduce = useReducedMotion();
  return (
    <section id="portfolio" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>Konceptprojekter</Eyebrow>
          <h2 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">Små idéer. <span className="text-gradient">Store digitale oplevelser.</span></h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">Disse er designforslag, jeg har lavet for at vise forskellige retninger. De er ikke rigtige kundeopgaver.</p>
          <p className="mt-2 text-sm text-muted-foreground">Billederne er AI-genererede til koncepterne. Dronebilledet viser en idé til dronevideo – ikke en faktisk optagelse.</p>
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1}>
              <Button asChild variant="ghost" className="group block h-auto w-full whitespace-normal p-0 text-left font-normal hover:bg-transparent hover:text-foreground">
              <motion.button type="button" aria-label={`Se konceptet ${p.name}`} onClick={() => setOpen(p)} whileHover={reduce ? {} : { y: -8 }}>
                <div className={`relative aspect-[4/5] overflow-hidden rounded-[2rem] p-5 ${p.bg}`}>
                  <span className="absolute right-4 top-4 z-10 rounded-full bg-card px-3 py-1 text-xs font-bold text-foreground">Koncept</span>
                  <div className="h-full rounded-2xl bg-card p-4 shadow-soft transition-transform duration-500 motion-safe:group-hover:-rotate-2 motion-safe:group-hover:scale-105">
                    <div className="mb-4 flex gap-1"><span className="size-2 rounded-full bg-primary" /><span className="size-2 rounded-full bg-secondary" /><span className="size-2 rounded-full bg-border" /></div>
                    <p className="text-xs font-semibold text-muted-foreground">{p.name}</p>
                    <p className="mt-2 font-display text-2xl font-extrabold leading-tight text-foreground">{p.title}</p>
                    <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-lg">
                      <img src={p.image} alt={p.alt} loading="lazy" width={1472} height={1104} className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" />
                      {p.id === "craft" && <span className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded-md bg-card/95 px-2 py-1 text-[10px] font-semibold text-foreground"><Scan className="size-3" aria-hidden />Dronevideo · konceptidé</span>}
                    </div>
                    <div className="mt-4 space-y-1.5"><div className="h-2 rounded-full bg-muted" /><div className="h-2 w-2/3 rounded-full bg-muted" /></div>
                    <span className="mt-4 inline-block rounded-full bg-primary px-3 py-1 text-[10px] font-bold text-primary-foreground">Læs mere</span>
                  </div>
                </div>
                <p className="mt-4 text-sm font-semibold text-primary">{p.kind} · {p.tag}</p>
                <h3 className="text-2xl font-bold">{p.name}</h3>
                <p className="mt-1 text-muted-foreground">{p.desc}</p>
              </motion.button>
              </Button>
            </Reveal>
          ))}
        </div>
      </div>
      <Dialog open={open !== null} onOpenChange={(isOpen) => { if (!isOpen) setOpen(null); }}>
        {open && (
          <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-lg bg-card p-6 shadow-pop sm:max-w-xl">
            <div className="pr-6">
              <p className="text-sm font-semibold text-primary">Konceptprojekt · {open.kind}</p>
              <DialogTitle className="mt-1 text-3xl font-extrabold">{open.name}</DialogTitle>
            </div>
            <img src={open.image} alt={open.alt} width={1472} height={1104} className="aspect-[4/3] w-full rounded-lg object-cover" />
            <p className="text-xs text-muted-foreground">AI-genereret konceptbillede{open.id === "craft" ? " · Idé til dronevideo, ikke en faktisk optagelse" : ""}</p>
            <DialogDescription>{open.desc}</DialogDescription>
            <h4 className="mt-2 font-bold">Designidéerne</h4>
            <ul className="space-y-2">{open.idea.map((x) => <li key={x}>✦ {x}</li>)}</ul>
            <Button asChild className="mt-4 h-auto whitespace-normal px-6 py-3 font-semibold"><a href="#kontakt" onClick={() => setOpen(null)}>Vil du have noget lignende?</a></Button>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
