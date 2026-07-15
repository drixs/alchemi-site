"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

const MAX = 12; // peak tilt in degrees at the card edges

type TiltCardProps = {
  children: ReactNode;
  /** classes applied to the tilting inner card (bg, padding, layout) */
  className?: string;
};

/**
 * transitions.dev "card hover tilt" (19-card-tilt), wrapped as a reusable
 * component. Pointer is tracked on the flat outer `.t-tilt`; the inner
 * `.t-tilt-card` rotates. Flattens under prefers-reduced-motion.
 */
export default function TiltCard({ children, className }: TiltCardProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tilt = outerRef.current;
    const card = cardRef.current;
    if (!tilt || !card) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");

    const reset = () => {
      tilt.classList.remove("is-hover");
      card.classList.remove("is-tilting");
      card.style.setProperty("--tilt-rx", "0deg");
      card.style.setProperty("--tilt-ry", "0deg");
    };

    const track = (e: PointerEvent) => {
      if (reduce.matches) return;
      const r = tilt.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      tilt.classList.add("is-hover");
      card.classList.add("is-tilting");
      card.style.setProperty("--tilt-ry", ((px - 0.5) * MAX).toFixed(2) + "deg");
      card.style.setProperty("--tilt-rx", ((0.5 - py) * MAX).toFixed(2) + "deg");
      card.style.setProperty("--tilt-gx", (px * 100).toFixed(1) + "%");
      card.style.setProperty("--tilt-gy", (py * 100).toFixed(1) + "%");
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        try {
          tilt.setPointerCapture(e.pointerId);
        } catch {
          /* ignore */
        }
      }
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") reset();
    };

    tilt.addEventListener("pointerdown", onDown);
    tilt.addEventListener("pointermove", track);
    tilt.addEventListener("pointerup", reset);
    tilt.addEventListener("pointercancel", reset);
    tilt.addEventListener("pointerleave", onLeave);
    return () => {
      tilt.removeEventListener("pointerdown", onDown);
      tilt.removeEventListener("pointermove", track);
      tilt.removeEventListener("pointerup", reset);
      tilt.removeEventListener("pointercancel", reset);
      tilt.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={outerRef} className="t-tilt h-full">
      <div ref={cardRef} className={cn("t-tilt-card h-full", className)}>
        {children}
        <div className="t-tilt-glare" />
      </div>
    </div>
  );
}
