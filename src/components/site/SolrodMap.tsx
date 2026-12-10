import { useEffect, useRef, useState } from "react";
import type { Map } from "leaflet";

export function SolrodMap() {
  const container = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let disposed = false;
    let map: Map | undefined;
    let observer: ResizeObserver | undefined;
    async function initialize() {
      const L = await import("leaflet");
      if (disposed || !container.current) return;
      map = L.map(container.current, { scrollWheelZoom: false }).setView([55.532, 12.218], 12);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);
      observer = new ResizeObserver(() => map?.invalidateSize());
      observer.observe(container.current);
    }
    initialize().catch(() => { if (!disposed) setFailed(true); });
    return () => {
      disposed = true;
      observer?.disconnect();
      map?.remove();
    };
  }, []);

  return (
    <div className="relative isolate h-80 w-full overflow-hidden rounded-lg border border-border bg-muted sm:h-96">
      <div ref={container} role="region" aria-label="Interaktivt kort over Solrød" className="h-full w-full" />
      {failed && <p role="status" className="absolute inset-0 flex items-center justify-center bg-muted px-6 text-center text-muted-foreground">Kortet kunne ikke indlæses.</p>}
    </div>
  );
}