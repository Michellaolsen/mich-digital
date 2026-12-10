import { lazy, Suspense, useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Reveal, Eyebrow } from "./Reveal";

const CrystalizedBall = lazy(() => import("@/components/reactbits/CrystalizedBall.jsx"));

export function CrystalBand() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <section aria-labelledby="krystal-titel" className="bg-ink px-4 py-24 text-ink-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>Digital magi</Eyebrow>
          <h2 id="krystal-titel" className="text-4xl font-extrabold leading-tight sm:text-5xl">
            Lidt AI-magi. <span className="text-gradient">Masser af menneskelig omtanke.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed opacity-75">
            AI giver mig fart og nye muligheder – men det er nysgerrighed, kreativitet og forståelse for dine kunder, der gør hjemmesiden levende.
          </p>
          <p className="mt-6 font-hand text-2xl text-secondary">Bevæg musen hen over kuglen – eller klik for at ryste den ✨</p>
        </Reveal>
        <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden>
          {mounted && (
            <Suspense fallback={null}>
              <CrystalizedBall preset="plasma" color="#FF3EA5" size={0.78} crackle={0.8} fill={0.5} interactive hoverStrength={0.7} paused={Boolean(reduce)} intro={!reduce} />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  );
}
