import Image from "next/image";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";
import worldDots from "../../public/assets/world-dots.png";

export default function Cta() {
  return (
    <section id="partner" className="relative overflow-hidden bg-mist">
      {/* Dotted world map backdrop */}
      <Image
        src={worldDots}
        alt=""
        aria-hidden
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-70 select-none"
      />

      <div className="relative mx-auto flex max-w-[1500px] flex-col items-start gap-8 px-5 py-20 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:px-[140px] lg:py-[130px]">
        <Reveal className="flex max-w-[600px] flex-col gap-4">
          <h2 className="text-balance text-3xl font-bold leading-[1.15] text-ink sm:text-4xl lg:text-[48px]">
            Scale digital infrastructure in emerging markets.
          </h2>
          <p className="text-pretty text-lg leading-[1.5] text-slate lg:text-[20px]">
            It starts with a conversation. Reach out, partner with us, and
            let&apos;s build new opportunities together.
          </p>
        </Reveal>
        <Button
          href="mailto:hello@alchemiventures.ai"
          size="lg"
          className="shrink-0 bg-light-green text-ink shadow-sm hover:bg-light-green/90 hover:text-ink"
        >
          Partner with Us
        </Button>
      </div>
    </section>
  );
}
