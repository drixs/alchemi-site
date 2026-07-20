/* eslint-disable @next/next/no-img-element */
const STEPS = [
  { n: "01", title: "Adapt", body: "Take world-class technology and rebuild it for developing-market constraints." },
  { n: "02", title: "Implement", body: "Every client engagement runs through the Lab — building and testing in the field." },
  { n: "03", title: "Leapfrog", body: "Skip the legacy step; deploy what the market is ready to adopt." },
];

export default function TheLab() {
  return (
    <section id="the-lab" className="relative overflow-hidden bg-surface py-16 md:py-28">
      <img
        src="/assets/lab-hand-globe.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -right-20 top-0 hidden h-[400px] w-auto opacity-60 lg:block"
      />
      <div className="relative mx-auto w-full max-w-[1350px] px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-16 lg:flex-row">
          <div className="max-w-[520px]">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-aqua">
              The Lab · How we build
            </p>
            <h2 className="font-alt mt-4 text-3xl font-semibold leading-tight text-ink md:text-[42px]">
              World-class technology, rebuilt for the field
            </h2>
            <figure className="mt-8 border-l-4 border-light-green pl-4">
              <blockquote className="text-base font-medium text-ink">
                &quot;In developing countries, you can leapfrog.&quot;
              </blockquote>
              <figcaption className="mt-1 text-[13px] text-slate">Jamey Butcher, CEO</figcaption>
            </figure>
          </div>
          <p className="max-w-[750px] pt-0 text-base font-medium leading-relaxed text-black lg:pt-10">
            The Lab adapts the world&apos;s best technology to the constraints of
            developing markets — then proves it through live client
            implementations, where building and experimentation happen together.
            It&apos;s the engine that turns decades of operational ground truth into
            platforms that work where they&apos;re deployed.
          </p>
        </div>

        <div className="mt-12 md:mt-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-slate">
            How the Lab works
          </p>
          {/* timeline track: dots intentionally absolute in the design */}
          <div className="relative mt-6 hidden h-10 md:block">
            <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-rule" />
            {["0%", "50%", "100%"].map((left) => (
              <div
                key={left}
                className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-aqua bg-surface"
                style={{ left }}
              />
            ))}
          </div>
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
            {STEPS.map((s) => (
              <div key={s.n}>
                <p className="font-alt text-xl font-semibold text-aqua">{s.n}</p>
                <p className="mt-2 text-[17px] font-semibold text-ink">{s.title}</p>
                <p className="mt-2 text-[13px] leading-relaxed text-slate">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
