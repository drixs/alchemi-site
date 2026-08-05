"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

type Item = { q: string; a: string };

// Answers sourced from the Figma wireframe (520:8499 "Who We Are — Alchemi").
const ITEMS: Item[] = [
  {
    q: "What is Alchemi?",
    a: "An independent platform company that builds, backs, and licenses technology for the developing world. Alchemi operates across three critical sectors — Fintech, Decision Intelligence, and Supply Chain — and deploys capital through the Investor Collective.",
  },
  {
    q: "How is Alchemi related to Chemonics?",
    a: "Alchemi draws on 50+ years of operational presence across the most complex environments on earth. That operational insight tells us which technologies work in developing-market contexts. Alchemi is independent — a technology company, not a development organization.",
  },
  {
    q: "Are the ventures independent companies?",
    a: "Yes. Higala, BayaniPay, Bahai Deals, and NMBLR are independent, external-facing platforms. Some are backed by Alchemi; each operates with its own customers and product roadmap.",
  },
  {
    q: "What is the Investor Collective?",
    a: "The Investor Collective is a club of people with shared interests — private capital flowing into new, lucrative markets in developing economies where traditional VC isn't looking, deployed into ventures that have already proven their model in-market.",
  },
  {
    q: "Is this impact investing?",
    a: "The ventures are built commercial-first — they must be sustainable and profitable. They also reach underserved customers, so impact follows as an outcome rather than the objective. We target commercial returns, not concessionary ones.",
  },
  {
    q: "Why the developing world?",
    a: "Capital allocation models were built around formal economies and abundant infrastructure. Developing markets operate differently, so capital either overlooks them or over-discounts them. Capital misprices markets it wasn't built to see — and that gap is the opportunity.",
  },
];

export default function AboutFaq() {
  return (
    <section id="faq" className="border-t border-rule bg-white py-20 md:py-[104px]">
      <div className="mx-auto w-full max-w-[1350px] px-6 md:px-10">
        <Reveal>
          <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-aqua">
            Questions
          </p>
          <h2 className="font-alt mt-3 text-3xl font-semibold tracking-tight text-ink md:text-[38px]">
            Frequently asked
          </h2>
        </Reveal>

        <Reveal index={1}>
          {/* Radix renders semantic <button>s with aria-expanded/aria-controls
              and full keyboard support; first item open per the wireframe. */}
          <Accordion.Root type="single" collapsible defaultValue="item-0" className="mt-8">
            {ITEMS.map((item, i) => (
              <Accordion.Item
                key={item.q}
                value={`item-${i}`}
                className="border-b border-rule"
              >
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-8 py-5 text-left">
                    <span className="font-alt text-pretty text-[17px] font-semibold leading-snug text-ink transition-colors duration-200 group-hover:text-dark-aqua">
                      {item.q}
                    </span>
                    <Plus
                      className="size-5 shrink-0 text-aqua transition-transform duration-200 group-data-[state=open]:rotate-45"
                      aria-hidden
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="accordion-content overflow-hidden">
                  <p className="max-w-[727px] pb-6 text-pretty text-[15px] leading-relaxed text-gray-2">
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
