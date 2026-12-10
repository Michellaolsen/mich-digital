import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#tilgang", label: "Tilgang" },
  { href: "#ydelser", label: "Ydelser" },
  { href: "#om-mig", label: "Om mig" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#priser", label: "Priser" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav aria-label="Hovedmenu" className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-border bg-card/80 px-5 py-3 shadow-soft backdrop-blur-md">
        <a href="#top" className="font-display text-lg font-bold tracking-tight text-foreground">
          MICH <span className="text-primary">Digital</span>
        </a>
        <ul className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="#kontakt" className="hidden rounded-full bg-ink px-5 py-2 text-sm font-semibold text-ink-foreground transition-transform hover:-translate-y-0.5 hover:bg-primary md:inline-block">
          Kontakt mig
        </a>
        <button type="button" className="md:hidden" aria-label={open ? "Luk menu" : "Åbn menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul className="mx-auto mt-2 max-w-6xl space-y-1 rounded-3xl border border-border bg-card p-4 shadow-soft md:hidden">
          {[...links, { href: "#kontakt", label: "Kontakt mig" }].map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-medium hover:bg-accent">{l.label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
