/* eslint-disable @next/next/no-img-element */
import GlobeLines from "./GlobeLines";

const PARTNERS = [
  { file: "partner-bayanipay.png", alt: "BayaniPay" },
  { file: "partner-triple-effect.png", alt: "Triple Effect Capital" },
  { file: "partner-bahai-deals.png", alt: "Bahai Deals" },
  { file: "partner-higala.png", alt: "Higala" },
  { file: "partner-saphron-dark.png", alt: "Saphron" },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-[600px] flex-col overflow-hidden bg-surface md:min-h-[820px] xl:min-h-[934px]">
      {/* Live globe, per the Figma composition (1500px design frame: globe
          1148px at x=722 — right edge overhangs the frame by ~32% of its
          width). The clip wrapper is a centered max-w-[1500px] box matching
          the design frame: below 1500px it equals the viewport, so the globe
          hugs and crops at the right edge; beyond 1500px it stops moving
          outward and stays attached to the page container boundary while the
          extra viewport width becomes outer whitespace. Crop, scale, and
          overlap therefore stay constant on wide and ultra-wide displays.
          Overhang uses translate-x (percentage of the globe's own width) so
          the crop scales with the globe — no single-viewport hardcoding.
          Draggable — the copy layer above is pointer-events-none. */}
      <div className="absolute inset-y-0 left-1/2 z-0 w-full max-w-[1500px] -translate-x-1/2 overflow-visible">
        <div
          className="absolute top-1/2 aspect-square w-[clamp(560px,76vw,1148px)] -translate-y-1/2 opacity-30 md:opacity-60 xl:opacity-90"
          style={{
            // small deliberate overhang past the layout boundary (per Figma);
            // fixed clamp, not a % of globe width, so the crop never grows
            // with the globe. The outer section's overflow-hidden does the
            // viewport-edge cropping below 1500px.
            right: "calc(-1 * clamp(64px, 6vw, 112px))",
          }}
        >
          <GlobeLines className="h-full w-full" />
        </div>
      </div>

      {/* copy layer — pointer events fall through to the globe except on links */}
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-[1350px] flex-1 px-6 pt-28 md:px-10 md:pt-[140px] xl:pt-[178px]">
        <div className="max-w-[600px]">
          <h1 className="font-alt text-4xl font-bold leading-[1.05] tracking-tight text-ink md:text-5xl xl:text-[67px]">
            The next wave of global growth must look different.
          </h1>
          <p className="mt-6 max-w-[560px] text-base leading-relaxed text-gray-1 md:mt-8 md:text-xl">
            Delivering technology and capital that reaches underserved customers
            at scale to transform stressed environments and low resource
            settings sustainably.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4 md:mt-10">
            <a
              href="#what-we-build"
              className="pointer-events-auto rounded-full bg-dark-aqua px-6 py-3 text-center text-sm font-semibold text-white hover:bg-aqua"
            >
              See what we build
            </a>
            <a
              href="#investor-collective"
              className="pointer-events-auto rounded-full border border-rule bg-white px-6 py-3 text-center text-sm font-semibold text-ink hover:border-dark-aqua"
            >
              Meet the Investor Collective
            </a>
          </div>
        </div>
      </div>

      {/* Partner logos: in-flow on mobile (no overlap with the CTAs), pinned to
          the bottom of the hero on large screens per the Figma composition. */}
      <div className="relative z-10 mt-12 w-full px-6 pb-8 md:px-10 lg:absolute lg:inset-x-0 lg:bottom-14 lg:mt-0 lg:pb-0">
        <div className="mx-auto flex w-full max-w-[1350px] flex-wrap items-center justify-center gap-x-8 gap-y-4 lg:justify-between">
          {PARTNERS.map((p) => (
            <img
              key={p.file}
              src={`/assets/${p.file}`}
              alt={p.alt}
              className="h-6 w-auto opacity-90 sm:h-8 lg:h-9"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
