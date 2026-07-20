export default function TwoEngines() {
  return (
    <section className="bg-white py-16 md:py-28">
      <div className="mx-auto flex w-full max-w-[1350px] flex-col items-start justify-between gap-20 px-6 md:px-10 lg:flex-row">
        <div className="max-w-[710px]">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-aqua">
            Why we can build this
          </p>
          <h2 className="font-alt mt-4 text-3xl font-semibold leading-[1.15] text-ink md:text-[44px]">
            Two engines
            <br />
            behind every platform.
          </h2>
        </div>
        <div className="max-w-[560px] pt-0 lg:pt-10">
          <p className="text-base leading-relaxed text-slate">
            The sectors are what we build. The Lab and the Investor Collective
            are how — the operating advantage that lets Alchemi build and fund
            what others can&apos;t reach.
          </p>
          <a
            href="#the-lab"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-aqua hover:text-dark-aqua"
          >
            <span aria-hidden>→</span> See how the engines work
          </a>
        </div>
      </div>
    </section>
  );
}
