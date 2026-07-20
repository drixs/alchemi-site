const SECTORS = [
  { name: "Fintech", layer: "Transaction layer", bg: "bg-dark-aqua", fg: "text-white" },
  { name: "Decision\nIntelligence", layer: "Intelligence layer", bg: "bg-gray-1", fg: "text-white" },
  { name: "Supply Chain", layer: "Operational layer", bg: "bg-light-green", fg: "text-ink" },
];

export default function WhatWeBuild() {
  return (
    <section id="what-we-build" className="bg-white py-14 md:py-20">
      <div className="mx-auto flex w-full max-w-[1350px] flex-col items-start justify-between gap-16 px-6 md:px-10 lg:flex-row">
        <div className="max-w-[640px]">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-aqua">
            What we build
          </p>
          <h2 className="font-alt mt-4 text-3xl font-semibold leading-[1.15] text-ink md:text-[46px]">
            Three critical sectors,
            <br />
            built from the infrastructure up.
          </h2>
          <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-gray-2">
            Core infrastructure all the way to the management visibility layer.
            You have to have the infrastructure and fabric to build for the
            leapfrog.
          </p>
        </div>

        <div className="w-full shrink-0 overflow-hidden rounded-xl lg:w-[520px]">
          {SECTORS.map((s) => (
            <div
              key={s.layer}
              className={`flex h-[120px] items-center justify-between px-8 ${s.bg} ${s.fg}`}
            >
              <span className="font-alt whitespace-pre-line text-2xl font-bold">{s.name}</span>
              <span className="text-base font-medium">{s.layer}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
