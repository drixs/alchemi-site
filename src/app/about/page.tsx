import type { Metadata } from "next";
import Nav from "@/components/study2/Nav";
import AboutIntro from "@/components/about/AboutIntro";
import Leadership from "@/components/about/Leadership";
import AboutFaq from "@/components/about/AboutFaq";
import Footer from "@/components/study2/Footer";

export const metadata: Metadata = {
  title: "Who We Are — Alchemi",
  description:
    "Alchemi is an independent platform company that builds, backs, and licenses technology for the developing world.",
};

export default function AboutPage() {
  return (
    <main className="relative">
      <Nav active="Who We Are" />
      <AboutIntro />
      <Leadership />
      <AboutFaq />
      <Footer />
    </main>
  );
}
