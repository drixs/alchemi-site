"use client";

import { useEffect, useRef } from "react";

type GlobeOpts = {
  texture: string;
  theme?: "light" | "dark";
  speed?: number;
  tilt?: number;
  phi?: number;
  inset?: number;
  rings?: number;
};
type GlobeHandle = { destroy: () => void };

/**
 * Client wrapper around the vanilla globe-lines component (dot-matrix sphere
 * + orbit-line net). Renders into a sized container; the globe fills it.
 */
export default function GlobeLines({
  className,
  options,
}: {
  className?: string;
  options?: Partial<GlobeOpts>;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let globe: GlobeHandle | null = null;
    let cancelled = false;
    // dynamic import: vanilla module touches window at call time only
    import("@/lib/globe-lines.js").then((mod) => {
      if (cancelled || !ref.current) return;
      const create = (mod.default ??
        (window as unknown as { AlchemiGlobeLines: unknown })
          .AlchemiGlobeLines) as (el: HTMLElement, o: GlobeOpts) => GlobeHandle;
      globe = create(ref.current, {
        texture: "/assets/map-texture-2k.png",
        theme: "light",
        ...options,
      });
    });
    return () => {
      cancelled = true;
      globe?.destroy();
    };
    // options is intentionally captured once — globe is not re-created on re-render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={ref} className={className} />;
}
