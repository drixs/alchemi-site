const CARDS = [
  { title: "Aligned", body: "A network of investors with shared conviction, not a conventional fund." },
  { title: "Overlooked", body: "Developing markets beyond the reach of traditional venture capital." },
  { title: "Proven", body: "Capital directed to ventures already working in-market." },
];

export default function InvestorCollective() {
  return (
    <section id="investor-collective" className="bg-mist py-16 md:py-28">
      <div className="mx-auto w-full max-w-[1350px] px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-16 lg:flex-row">
          <div className="max-w-[740px]">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-ink">
              The Investor Collective · How we fund
            </p>
            <h2 className="font-alt mt-4 text-3xl font-semibold leading-tight text-ink md:text-[44px]">
              Private capital for markets others overlook
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-ink">
              The Collective is a club of aligned investors — people with shared
              conviction, not a conventional fund — putting private capital into
              new, lucrative developing economies that traditional venture
              capital hasn&apos;t reached. Capital flows to ventures that have
              already proven their model in the field.
            </p>
          </div>

          <div className="w-full shrink-0 space-y-4 lg:w-[520px]">
            {CARDS.map((c) => (
              <div key={c.title} className="rounded-xl bg-ink p-6">
                <div className="flex items-center gap-3">
                  <span className="size-2 rounded-full bg-light-green" aria-hidden />
                  <p className="font-alt text-[17px] font-semibold text-white">{c.title}</p>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-white">{c.body}</p>
              </div>
            ))}
          </div>
        </div>

        <blockquote className="font-alt mt-12 border-t border-rule pt-8 md:mt-20 md:pt-10 text-center text-2xl font-semibold text-dark-aqua md:text-3xl">
          Technology and capital, together, are how developing markets leapfrog.
        </blockquote>
      </div>
    </section>
  );
}
