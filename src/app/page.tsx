import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SubHero from "@/components/SubHero";
import EnterpriseSolutions from "@/components/EnterpriseSolutions";
import Ventures from "@/components/Ventures";
import Team from "@/components/Team";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SubHero />
        <EnterpriseSolutions />
        <Ventures />
        <Team />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
