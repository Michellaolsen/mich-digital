import { ArrowUpRight, Check, Camera, MapPin, ScanEye, Film, Plane, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SolrodMap } from "./SolrodMap";
import { Reveal, Eyebrow } from "./Reveal";
import { pricingTerms, serviceAddons, websitePlans } from "./pricing-data";

const serviceIcons = [Film, Plane, ScanEye, Camera, Wrench, MapPin];

export function Pricing() {
  return (
    <section id="priser" className="bg-muted px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <Eyebrow>Priser</Eyebrow>
          <h2 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">Billig at bygge. <span className="text-gradient">Personlig i alt det, der tæller.</span></h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">Selve hjemmesiden er billig at bygge gennem mig. Det, du betaler mere for, er min tid, indsigt og personlige service – arbejdet med at forstå din butik, dine kunder og dine behov.</p>
        </Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {websitePlans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <article className={`relative flex h-full flex-col rounded-[2rem] p-8 transition-transform hover:-translate-y-2 ${p.hi ? "bg-ink text-ink-foreground shadow-pop lg:-translate-y-4" : "border border-border bg-card shadow-soft"}`}>
                {p.hi && <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">Mere plads</span>}
                <h3 className="text-2xl font-bold">{p.name}</h3>
                <p className="mt-2 opacity-75">{p.lead}</p>
                <p className="mt-7 flex items-baseline gap-2"><span className="text-6xl font-extrabold">{p.priceDkk}</span><span className="text-xl font-bold">kr.</span></p>
                <p className="mt-2 text-sm opacity-75">For selve hjemmesidebyggeriet</p>
                <ul className="mt-6 flex-1 space-y-3">
                  <li className="flex gap-2"><Check className="size-5 shrink-0 text-secondary" aria-hidden />{p.pages}</li>
                  <li className="flex gap-2"><Check className="size-5 shrink-0 text-secondary" aria-hidden />AI-assisteret hjemmesidebyggeri</li>
                </ul>
                {!pricingTerms.personalServiceIncluded && <p className="mt-5 border-t border-current/20 pt-4 text-sm opacity-75">Personlig service og ekstra ydelser er ikke inkluderet.</p>}
                <Button asChild size="lg" className={`mt-6 h-auto rounded-full px-6 py-3 font-semibold ${p.hi ? "bg-primary text-primary-foreground" : "bg-ink text-ink-foreground hover:bg-ink/90"}`}><a href="#kontakt">Få et samlet tilbud<ArrowUpRight aria-hidden /></a></Button>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 border-t border-border pt-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <Eyebrow>Min personlige service · betales særskilt</Eyebrow>
              <h3 className="text-3xl font-extrabold sm:text-4xl">Jeg bygger ikke bare en side.<br /><span className="text-gradient">Jeg sætter mig ind i din verden.</span></h3>
              <p className="mt-5 text-lg text-muted-foreground">Jeg kommer ud til din butik, stiller de rigtige spørgsmål og sætter mig ind i dit kundesegment. Det er her, min personlige service gør forskellen – og det er den del, der koster mere end selve hjemmesidebyggeriet.</p>
              <p className="mt-4 text-muted-foreground">Vælg de tilkøb, der passer til din virksomhed. Alle tilkøb aftales og prissættes særskilt – og du får et samlet tilbud, før vi går i gang. Tracking af hjemmesiden kan også aftales.</p>
              <figure className="mt-10">
                <SolrodMap />
                <p className="mt-4 flex items-center gap-2 text-sm font-semibold"><MapPin className="size-5 shrink-0 text-secondary" aria-hidden />Små lokale virksomheder nær Solrød</p>
                <figcaption className="mt-5 font-hand text-3xl text-primary">Din virksomhed. Mit personlige engagement.</figcaption>
              </figure>
              <Button asChild size="lg" className="mt-6 h-auto whitespace-normal rounded-full px-6 py-3"><a href="#kontakt">Lad os tale om din virksomhed<ArrowUpRight aria-hidden /></a></Button>
            </div>
            <div className="divide-y divide-border">
              <h4 className="pb-5 text-2xl font-bold">Det kan du tilkøbe</h4>
              {serviceAddons.map((service, index) => {
                const Icon = serviceIcons.at(index) ?? Camera;
                return <div key={service.id} className="flex items-start gap-4 py-5"><Icon className="size-6 shrink-0 text-primary" aria-hidden /><div className="min-w-0"><h5 className="text-lg font-bold">{service.name}</h5><p className="mt-2 font-bold text-primary">Fra {service.priceDkk.toLocaleString("da-DK")} kr.{service.monthly ? "/måned" : ""}</p><p className="mt-1 text-sm text-muted-foreground">{service.scope}</p></div></div>;
              })}
              <p className="pt-5 text-sm text-muted-foreground">Fra-priserne gælder det beskrevne omfang. Endelig pris aftales i dit tilbud. Moms og eventuel transport er endnu ikke afklaret.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
