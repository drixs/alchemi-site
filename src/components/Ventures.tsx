import Image, { type StaticImageData } from "next/image";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";
import TiltCard from "./ui/TiltCard";
import { cn } from "@/lib/cn";
import mockupHigala from "../../public/assets/mockup-higala.png";
import mockupTriple from "../../public/assets/mockup-tripleeffect.png";
import mockupBayani from "../../public/assets/mockup-bayanipay.png";
import mockupBahai from "../../public/assets/mockup-bahai.png";
import mockupSaphron from "../../public/assets/mockup-saphron.png";

type Venture = {
  name: string;
  logo: string;
  logoWidth: number;
  tagline: string;
  bg: string;
  text: string;
  mockup: StaticImageData;
  mockupClass: string;
};

const ventures: Venture[] = [
  {
    name: "Higala",
    logo: "/assets/logo-higala-white.svg",
    logoWidth: 113,
    tagline: "Inclusive payment infrastructure. Built with the rural banks it serves.",
    bg: "bg-ink",
    text: "text-white",
    mockup: mockupHigala,
    mockupClass: "right-2 -bottom-6 w-[46%] max-w-[300px] sm:right-6",
  },
  {
    name: "Triple Effect Capital",
    logo: "/assets/logo-tripleeffect-white.svg",
    logoWidth: 128,
    tagline: "Impact capital infrastructure designed for how institutional investors actually work.",
    bg: "bg-dark-aqua",
    text: "text-white",
    mockup: mockupTriple,
    mockupClass: "right-0 bottom-0 w-[58%] max-w-[440px]",
  },
  {
    name: "BayaniPay",
    logo: "/assets/logo-bayanipay-white.svg",
    logoWidth: 180,
    tagline: "Digital financial services built from inside the communities they reach.",
    bg: "bg-dark-aqua",
    text: "text-white",
    mockup: mockupBayani,
    mockupClass: "right-1 -bottom-4 w-[52%] max-w-[240px]",
  },
  {
    name: "Bahai Deals",
    logo: "/assets/partner-bahai-deals.png",
    logoWidth: 150,
    tagline: "Accelerating Philippine real estate's access to global buyers.",
    bg: "bg-light-green",
    text: "text-ink",
    mockup: mockupBahai,
    mockupClass: "right-0 bottom-0 w-[58%] max-w-[260px]",
  },
  {
    name: "Saphron",
    logo: "/assets/logo-saphron-white.svg",
    logoWidth: 122,
    tagline: "Enabling accessible insurance for the 4.4B uninsured.",
    bg: "bg-gray-1",
    text: "text-white",
    mockup: mockupSaphron,
    mockupClass: "right-0 -bottom-4 w-[56%] max-w-[250px]",
  },
];

function VentureCard({ v, index }: { v: Venture; index: number }) {
  const isPng = v.logo.endsWith(".png");
  return (
    <Reveal index={index} className="h-full">
      <TiltCard
        className={cn(
          "flex min-h-[320px] flex-col justify-between !rounded-[4px] p-8 lg:min-h-[371px]",
          v.bg,
          v.text,
        )}
      >
        {/* Logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={v.logo}
          alt={v.name}
          style={{ width: v.logoWidth }}
          className={cn("relative z-10 h-auto", isPng && "object-contain")}
        />

        {/* Tagline */}
        <p className="relative z-10 max-w-[52%] text-pretty text-base leading-[1.5] sm:text-lg">
          {v.tagline}
        </p>

        {/* Mockup bleed */}
        <Image
          src={v.mockup}
          alt=""
          aria-hidden
          loading="lazy"
          className={cn(
            "pointer-events-none absolute z-0 h-auto select-none drop-shadow-2xl",
            v.mockupClass,
          )}
        />
      </TiltCard>
    </Reveal>
  );
}

export default function Ventures() {
  return (
    <section id="ventures" className="bg-white">
      {/* Header */}
      <div className="mx-auto flex max-w-[1500px] flex-col items-start gap-6 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-[100px] lg:py-[75px]">
        <Reveal className="flex max-w-[880px] flex-col gap-3">
          <h2 className="text-balance text-3xl font-semibold leading-[1.3] text-ink lg:text-[36px]">
            What we build and back.
          </h2>
          <p className="text-pretty text-lg leading-[1.5] text-slate lg:text-[20px]">
            Alchemi Ventures builds and backs companies that extend
            institutional access, financial resilience, and market connectivity,
            each one grounded in Chemonics&apos; decades of operational presence
            in the markets they serve.
          </p>
        </Reveal>
        <Button href="#partner" size="lg" className="shrink-0">
          Partner with Us
        </Button>
      </div>

      {/* Grid */}
      <div className="mx-auto max-w-[1500px] px-5 pb-16 sm:px-8 lg:px-[100px] lg:pb-[75px]">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <VentureCard v={ventures[0]} index={0} />
          <VentureCard v={ventures[1]} index={1} />
        </div>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <VentureCard v={ventures[2]} index={0} />
          <VentureCard v={ventures[3]} index={1} />
          <VentureCard v={ventures[4]} index={2} />
        </div>
      </div>
    </section>
  );
}
