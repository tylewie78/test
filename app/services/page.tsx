import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services — Ty Lewis",
  description: "Keynote speaking, business consulting, and mentorship & coaching services by Ty Lewis.",
};

const services = [
  {
    num: "01",
    tags: ["Leadership", "Mental Health", "Resilience"],
    title: "Keynote Speaking",
    desc: "Engaging, honest talks that challenge assumptions, spark real conversations, and move audiences to action. Designed for conferences, schools, corporate events, and everything in between.",
    href: "/services/keynote-speaking",
    img: "linear-gradient(135deg, #b8cec6 0%, #7aada3 100%)",
    features: ["Custom-tailored presentations", "Interactive Q&A sessions", "Pre-event consultation included", "Virtual & in-person formats"],
  },
  {
    num: "02",
    tags: ["Strategy", "Finance", "Real Estate"],
    title: "Business Consulting",
    desc: "Strategic guidance grounded in real-world banking and real estate experience. No fluff—just clear frameworks and direct feedback that help you build and grow with intention.",
    href: "/services/business-consulting",
    img: "linear-gradient(135deg, #c8d5c0 0%, #8aaa80 100%)",
    features: ["Business strategy development", "Financial planning guidance", "Market analysis & research", "Ongoing advisory support"],
  },
  {
    num: "03",
    tags: ["Development", "Career", "Accountability"],
    title: "Mentorship & Coaching",
    desc: "One-on-one development for individuals serious about growth. Whether you're building a career, launching a business, or finding your voice—Ty meets you where you are.",
    href: "/services/mentorship",
    img: "linear-gradient(135deg, #c0c8d8 0%, #8090b8 100%)",
    features: ["Weekly 1:1 sessions", "Goal setting & accountability", "Career transition support", "Personal brand development"],
  },
];

export default function ServicesPage() {
  return (
    <main>
      <Nav />

      {/* Page hero */}
      <section className="pt-32 pb-20 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-[#6b7280] mb-8">
            <Link href="/" className="hover:text-[#0d7a5e] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#18181b] font-medium">Services</span>
          </div>
          <div className="flex items-center gap-2 mb-5">
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path d="M1 10L10 1M10 1H3M10 1V8" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#0d7a5e] uppercase">What I Offer</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-[#18181b] leading-tight max-w-2xl">
            Strategic Services<br />
            Built for Real{" "}
            <span className="font-[var(--font-playfair)] italic font-semibold">Impact</span>
          </h1>
        </div>
      </section>

      {/* Services list */}
      <section className="py-16 px-6 md:px-10 bg-[#f5f2ed]">
        <div className="max-w-7xl mx-auto space-y-6">
          {services.map((s) => (
            <div key={s.num} className="bg-white rounded-2xl border border-[#e5e1db] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-0">
                <div className="p-8 md:p-10">
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    <span className="text-xs font-bold text-[#0d7a5e] tracking-widest">{s.num}</span>
                    {s.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-semibold tracking-wider uppercase text-[#0d7a5e] bg-[#edf7f3] px-2.5 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-[#18181b] mb-4">{s.title}</h2>
                  <p className="text-[#6b7280] leading-relaxed mb-7 max-w-xl">{s.desc}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                    {s.features.map((f) => (
                      <div key={f} className="flex items-center gap-2.5 text-sm text-[#18181b]">
                        <div className="w-4 h-4 rounded-full bg-[#edf7f3] flex items-center justify-center shrink-0">
                          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                            <path d="M1.5 4l2 2 3-3" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                        {f}
                      </div>
                    ))}
                  </div>
                  <Link
                    href={s.href}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#0d7a5e] text-white text-sm font-semibold rounded-lg hover:bg-[#0a6b51] transition-colors"
                  >
                    Learn More
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                      <path d="M1 10L10 1M10 1H3M10 1V8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </Link>
                </div>
                <div className="hidden lg:block relative" style={{ background: s.img }}>
                  {/* Replace with actual images */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
