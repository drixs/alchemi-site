"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import Reveal from "./ui/Reveal";

type Item = { q: string; a: string };

// NOTE: the Figma answers are placeholder lorem ipsum. Copy below is drafted
// from the Alchemi/Chemonics brand context pending client-supplied FAQ copy.
const items: Item[] = [
  {
    q: "How is Alchemi different from a typical venture studio?",
    a: "Most studios start with a thesis. Alchemi starts with 50+ years of Chemonics delivery experience across 160 countries, so every venture is built from inside the problem rather than around it.",
  },
  {
    q: "Why was Alchemi created?",
    a: "To turn Chemonics' operational ground truth into scalable technology, building and backing companies that reach the 4.2 billion people traditional software was never designed for.",
  },
  {
    q: "What is Chemonics International and why does it matter?",
    a: "Chemonics is a global development organization with 50+ years of on-the-ground presence in 160 countries. That field experience is what shapes Alchemi's platforms for real conditions, not assumptions.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-mist">
      <div className="mx-auto flex max-w-[700px] flex-col gap-6 px-5 py-20 sm:px-8 lg:py-[100px]">
        <Reveal>
          <h2 className="text-balance text-xl font-semibold leading-[1.3] text-ink lg:text-[24px]">
            Frequently Asked Questions
          </h2>
        </Reveal>

        <Reveal index={1}>
          <Accordion.Root type="single" collapsible defaultValue="item-0">
            {items.map((item, i) => (
              <Accordion.Item
                key={item.q}
                value={`item-${i}`}
                className="border-b-[0.5px] border-[#ddddde]"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-8 py-6 text-left">
                    <span className="text-pretty text-lg font-semibold leading-[1.2] text-dark-aqua transition-colors duration-200 group-hover:text-aqua lg:text-2xl">
                      {item.q}
                    </span>
                    <ChevronDown
                      className="size-6 shrink-0 text-dark-aqua transition-transform duration-200 group-hover:text-aqua group-data-[state=open]:rotate-180"
                      aria-hidden
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="accordion-content overflow-hidden">
                  <p className="max-w-[600px] pb-6 text-pretty text-[15px] leading-[1.6] text-[#858b91]">
                    {item.a}
                  </p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </Reveal>
      </div>
    </section>
  );
}
