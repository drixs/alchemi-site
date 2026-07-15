import Image from "next/image";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";
import bayanipay from "../../public/assets/partner-bayanipay.png";
import tripleEffect from "../../public/assets/partner-triple-effect.png";
import bahaiDeals from "../../public/assets/partner-bahai-deals.png";
import higala from "../../public/assets/partner-higala.png";
import saphron from "../../public/assets/partner-saphron.png";

const partners = [
  { src: bayanipay, alt: "BayaniPay" },
  { src: tripleEffect, alt: "Triple Effect Capital" },
  { src: bahaiDeals, alt: "Bahai Deals" },
  { src: higala, alt: "Higala" },
  { src: saphron, alt: "Saphron" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-surface pt-[72px] lg:pt-[100px]"
    >
      {/* Background globe */}
      <div
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 select-none opacity-50 sm:opacity-70 lg:opacity-100"
        aria-hidden
      >
        {/* Decorative vector globe (SVG export from Figma). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/hero-globe.svg"
          alt=""
          className="h-auto w-[520px] max-w-none translate-x-1/3 sm:w-[720px] lg:w-[1080px] lg:translate-x-[18%]"
        />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100dvh-100px)] max-w-[1500px] flex-col justify-center px-5 py-16 sm:px-8 lg:px-[140px] lg:py-24">
        <Reveal className="flex w-full max-w-[600px] flex-col gap-8 lg:gap-[50px]">
          <div className="flex flex-col gap-5 lg:gap-[26px]">
            <h1 className="text-balance text-3xl font-semibold leading-[1.3] text-[#191c1f] sm:text-4xl lg:text-[36px]">
              Alchemi Ventures builds fintech, government, and supply chain
              platforms for overlooked markets.
            </h1>
            <p className="text-pretty text-lg leading-[1.5] text-gray-1 lg:text-[20px]">
              Chemonics spent decades embedded in 160 countries, working
              directly alongside the institutions it serves. Alchemi channels
              that field experience into technology shaped by real conditions.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <Button href="#partner" variant="primary" size="lg">
              Partner with Us
            </Button>
            <Button href="#about" variant="outline" size="lg">
              Our Approach
            </Button>
          </div>
        </Reveal>
      </div>

      {/* Trust bar */}
      <div className="relative mx-auto max-w-[1500px] px-5 pb-14 sm:px-8 lg:pb-[107px]">
        <Reveal
          index={1}
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 sm:gap-x-12 lg:gap-x-[50px]"
        >
          {partners.map((p) => (
            <Image
              key={p.alt}
              src={p.src}
              alt={p.alt}
              className="h-6 w-auto object-contain sm:h-8 lg:h-9"
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
