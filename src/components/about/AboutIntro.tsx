import Reveal from "@/components/ui/Reveal";

export default function AboutIntro() {
  return (
    <section className="bg-surface">
      <div className="mx-auto w-full max-w-[1350px] px-6 pb-16 pt-20 md:px-10 md:pb-20 md:pt-24">
        <Reveal>
          <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-aqua">
            Who we are
          </p>
          <h1 className="font-alt mt-4 max-w-[760px] text-4xl font-semibold leading-[1.14] tracking-tight text-ink md:text-5xl xl:text-[58px]">
            Built with 50+ years of developing-market experience
          </h1>
          <p className="mt-5 max-w-[650px] text-lg leading-relaxed text-gray-2 md:text-[19px]">
            Alchemi is an independent platform company that builds, backs, and
            licenses technology for the developing world — translating decades
            of operational insight into working platforms and the capital to
            scale them.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
