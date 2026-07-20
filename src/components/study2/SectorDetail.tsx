/* eslint-disable @next/next/no-img-element */

export type Venture = { name: string; blurb: string };
export type Sector = {
  id: string;
  layer: string;
  name: string;
  intro: string;
  ventures: Venture[];
  /** complete image-container export from Figma (1360x480 @4x, radius 50) */
  image: { file: string; alt: string };
};

export const SECTORS: Sector[] = [
  {
    id: "fintech",
    layer: "Transaction layer",
    name: "Fintech",
    intro:
      "White-label platforms that sit on top of a profound infrastructure of SOC2 compliance, core banking, and compliance rails — the transaction layer for how money actually moves in developing markets.",
    ventures: [
      { name: "Higala", blurb: "In-country interbank switch and platform banking" },
      { name: "BayaniPay", blurb: "Cross-border transactions, remittance, and billpay" },
      { name: "Bahai Deals", blurb: "Property acquisition and structured financing" },
    ],
    image: { file: "fintech-product-ui.png", alt: "Fintech product mockups" },
  },
  {
    id: "decision-intelligence",
    layer: "Intelligence layer",
    name: "Decision Intelligence",
    intro:
      "Management visibility built into government operations and institutional decision-making — decision systems drawn from 50+ years of operational ground truth about how systems actually work in developing countries.",
    ventures: [
      { name: "ChemInsights", blurb: "Operational decision dashboards" },
      { name: "Yemen · Jordan", blurb: "Government systems in-market" },
      { name: "NMBLR", blurb: "Enterprise AI orchestration" },
    ],
    image: { file: "decision-intelligence-dashboard.png", alt: "Decision Intelligence dashboard" },
  },
  {
    id: "supply-chain",
    layer: "Operational layer",
    name: "Supply Chain",
    intro:
      "A control tower sitting on top of the demand and supply — built by teams that have managed supply chains at scale across developing markets for 50+ years.",
    ventures: [
      { name: "Procurement", blurb: "Procurement agent, strategic sourcing, and professional services" },
      { name: "Control tower", blurb: "End-to-end control tower fabric and AI-native applications" },
    ],
    image: { file: "supply-chain-control-tower.png", alt: "Supply chain control tower" },
  },
];

export default function SectorDetail({ sector }: { sector: Sector }) {
  return (
    <section id={sector.id} className="bg-surface py-14 md:py-20">
      <div className="mx-auto w-full max-w-[1350px] px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-16 lg:flex-row">
          <div className="max-w-[640px]">
            <p className="text-[13px] font-semibold uppercase tracking-wide text-aqua">
              {sector.layer}
            </p>
            <h2 className="font-alt mt-4 text-3xl font-bold leading-tight text-ink md:text-[46px]">
              {sector.name}
            </h2>
            <p className="mt-6 max-w-[560px] text-lg font-medium leading-relaxed text-ink">
              {sector.intro}
            </p>
            <a
              href="#"
              className="mt-8 inline-block rounded-full bg-dark-aqua px-5 py-2.5 text-sm font-semibold text-white hover:bg-aqua"
            >
              Learn more
            </a>
          </div>

          <ul className="w-full shrink-0 divide-y divide-rule lg:w-[384px]">
            {sector.ventures.map((v) => (
              <li key={v.name} className="py-4">
                <p className="font-alt text-[16px] font-semibold text-ink">{v.name}</p>
                <p className="mt-1 text-[15px] text-gray-2">{v.blurb}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* complete image container from the mockup — single asset slot */}
        <div className="mt-10 overflow-hidden md:mt-16 rounded-3xl md:rounded-[50px]">
          <img
            src={`/assets/${sector.image.file}`}
            alt={sector.image.alt}
            className="aspect-[1360/480] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
