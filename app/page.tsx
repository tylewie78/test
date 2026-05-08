import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import PillarBar from "@/components/PillarBar";
import PartnerSection from "@/components/PartnerSection";
import StatsRow from "@/components/StatsRow";
import ExpertiseSection from "@/components/ExpertiseSection";
import ServicesList from "@/components/ServicesList";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <PillarBar />
      <PartnerSection />
      <StatsRow />
      <ExpertiseSection />
      <ServicesList />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
