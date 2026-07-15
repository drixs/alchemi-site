import Image from "next/image";
import Reveal from "./ui/Reveal";
import { cn } from "@/lib/cn";
import worldMap from "../../public/assets/world-map.png";

type Stat = {
  value: string;
  label: string;
  card: string;
  number: string;
  caption: string;
};

const stats: Stat[] = [
  {
    value: "50+",
    label: "Years of operational ground truth",
    card: "bg-light-green",
    number: "text-dark-aqua",
    caption: "text-slate",
  },
  {
    value: "160",
    label: "Countries of delivery experience",
    card: "bg-dark-aqua",
    number: "text-white",
    caption: "text-white/90",
  },
  {
    value: "4.2B",
    label: "People overlooked by traditional tech",
    card: "bg-teal",
    number: "text-dark-aqua",
    caption: "text-slate",
  },
];

export default function SubHero() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-surface py-20 lg:py-[100px]"
    >
      {/* Faded world map backdrop */}
      <Image
        src={worldMap}
        alt=""
        aria-hidden
        loading="lazy"
        className="pointer-events-none absolute left-1/2 top-1/2 w-[140%] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-50 select-none"
      />

      <div className="relative mx-auto flex max-w-[1100px] flex-col items-center gap-8 px-5 sm:px-8 lg:gap-[32px]">
        <Reveal className="flex flex-col items-center gap-4 text-center lg:gap-5">
          <h2 className="text-balance text-3xl font-medium leading-[1.1] text-ink sm:text-4xl lg:text-[48px]">
            Built from{" "}
            <span className="font-bold">inside the problem</span>, not around it.
          </h2>
          <p className="max-w-[720px] text-pretty text-base leading-[1.8] text-slate">
            Chemonics&apos; venture studio for digital platforms that strengthen
            financial systems, public institutions, and service networks.
          </p>
        </Reveal>

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-3 lg:gap-10">
          {stats.map((s, i) => (
            <Reveal
              key={s.value}
              index={i}
              className={cn(
                "flex min-h-[220px] flex-col items-center justify-center gap-2 rounded-[4px] px-8 py-6 text-center lg:min-h-[251px]",
                s.card,
              )}
            >
              <p className={cn("text-5xl font-semibold lg:text-[48px]", s.number)}>
                {s.value}
              </p>
              <p className={cn("text-base leading-[1.4]", s.caption)}>
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
