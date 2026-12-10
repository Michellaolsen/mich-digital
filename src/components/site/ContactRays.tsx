import { lazy, Suspense, useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const LightRays = lazy(() => import("@/components/reactbits/LightRays.jsx"));

export function ContactRays() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {mounted && (
        <Suspense fallback={null}>
          <LightRays raysOrigin="top-left" raysColor="#FF3EA5" raysSpeed={reduce ? 0 : 0.8} lightSpread={0.8} rayLength={2.6} glow={0.45} intensity={1.1} haze={0.25} followMouse={!reduce} mouseInfluence={0.08} cursorShadow={false} clickPulse={false} intro={!reduce} />
        </Suspense>
      )}
    </div>
  );
}
