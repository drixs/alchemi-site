import type { Metadata } from "next";
import LenisProvider from "@/components/study2/LenisProvider";
import Nav from "@/components/study2/Nav";
import Hero from "@/components/study2/Hero";
import WhatWeBuild from "@/components/study2/WhatWeBuild";
import SectorDetail, { SECTORS } from "@/components/study2/SectorDetail";
import TwoEngines from "@/components/study2/TwoEngines";
import TheLab from "@/components/study2/TheLab";
import InvestorCollective from "@/components/study2/InvestorCollective";
import Footer from "@/components/study2/Footer";

export const metadata: Metadata = {
  title: "Alchemi — Design Study #2",
  description: "Technology and capital for the developing world.",
};

export default function DesignStudy2() {
  return (
    <LenisProvider>
      <main className="relative">
        <Nav />
        <Hero />
        <WhatWeBuild />
        {SECTORS.map((s) => (
          <SectorDetail key={s.id} sector={s} />
        ))}
        <TwoEngines />
        <TheLab />
        <InvestorCollective />
        <Footer />
      </main>
    </LenisProvider>
  );
}
