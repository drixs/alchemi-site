import Image, { type StaticImageData } from "next/image";
import Button from "./ui/Button";
import Reveal from "./ui/Reveal";
import { cn } from "@/lib/cn";
import iconCube from "../../public/assets/uim_cube.png";
import iconGraphBar from "../../public/assets/uim_graph-bar.png";
import iconLayers from "../../public/assets/uim_layers-alt.png";

type Solution = {
  title: string;
  body: string;
  bg: string;
  icon: StaticImageData;
};

// uim icons (uim:cube / uim:graph-bar / uim:layers-alt) from the assets folder.
const solutions: Solution[] = [
  {
    title: "Fintech",
    body: "Billions lack access to financial systems. We build the infrastructure to bridge that gap.",
    bg: "bg-slate",
    icon: iconCube,
  },
  {
    title: "Decision Intelligence",
    body: "We transform scattered data into actionable decision systems for leaders.",
    bg: "bg-aqua",
    icon: iconGraphBar,
  },
  {
    title: "Supply Chain",
    body: "Essential goods often miss those in need. We create the smart layer to fix that.",
    bg: "bg-ink",
    icon: iconLayers,
  },
];

export default function EnterpriseSolutions() {
  return (
    <section id="solutions" className="bg-dark-aqua">
      {/* Section header */}
      <div className="mx-auto flex max-w-[1500px] flex-col items-start gap-8 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:gap-[200px] lg:px-[100px] lg:py-[50px]">
        <Reveal className="flex flex-1 flex-col gap-3 text-white">
          <h2 className="text-balance text-2xl font-semibold leading-[1.3] lg:text-[28px]">
            Solving what standard software misses.
          </h2>
          <p className="max-w-[640px] text-pretty text-lg leading-[1.5] text-white/90 lg:text-[20px]">
            We pair applied AI with operational data and local delivery
            knowledge, built for problems generic platforms can&apos;t reach.
          </p>
        </Reveal>
        <Button
          href="#partner"
          size="md"
          className="bg-light-green text-gray-1 shadow-sm hover:bg-light-green/90 hover:text-gray-1"
        >
          Partner with Us
        </Button>
      </div>

      {/* Solutions grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3">
        {solutions.map(({ title, body, bg, icon }, i) => (
          <Reveal
            key={title}
            index={i}
            className={cn(
              "group flex min-h-[420px] flex-col justify-end gap-10 overflow-hidden p-8 text-white transition-transform duration-200 lg:min-h-[702px] lg:p-10",
              bg,
            )}
          >
            <div className="flex flex-col gap-3">
              <h3 className="text-balance text-4xl font-bold leading-none lg:text-[48px]">
                {title}
              </h3>
              <p className="max-w-[400px] text-pretty text-xl leading-[1.5] text-white/90 lg:text-2xl">
                {body}
              </p>
            </div>
            <Image
              src={icon}
              alt=""
              aria-hidden
              className="size-32 w-auto opacity-90 transition-transform duration-200 group-hover:scale-105 lg:size-[200px]"
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
