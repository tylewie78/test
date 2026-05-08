import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Services from "@/components/Services";
import About from "@/components/About";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#09090f] min-h-screen">
      <Nav />
      <Hero />
      <Ticker />
      <Services />
      <About />
      <Process />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
