import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import StatsRow from "@/components/StatsRow";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Ty Lewis",
  description: "Learn about Ty Lewis — speaker, consultant, and mentor with 10+ years of experience in leadership, banking, and real estate.",
};

export default function AboutPage() {
  return (
    <main>
      <Nav />

      {/* Page hero */}
      <section className="pt-32 pb-20 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-[#6b7280] mb-8">
            <a href="/" className="hover:text-[#0d7a5e] transition-colors">Home</a>
            <span>/</span>
            <span className="text-[#18181b] font-medium">About</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-5">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <path d="M1 10L10 1M10 1H3M10 1V8" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#0d7a5e] uppercase">About Ty</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-[#18181b] leading-tight mb-6">
                From the Block<br />
                to the{" "}
                <span className="font-[var(--font-playfair)] italic font-semibold">Boardroom</span>
              </h1>
              <p className="text-[#6b7280] text-lg leading-relaxed">
                A speaker, consultant, and mentor whose career is built on one
                foundation: lived experience backed by real results.
              </p>
            </div>

            {/* Photo */}
            <div
              className="relative aspect-[4/3] rounded-2xl overflow-hidden"
              style={{ background: "linear-gradient(135deg, #b0cac2 0%, #7aada3 60%, #5a9990 100%)" }}
            >
              {/* Replace with: <Image src="/ty-about.jpg" fill alt="Ty Lewis" className="object-cover object-top" /> */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#18181b]/20 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <StatsRow />

      {/* Bio sections */}
      <section className="py-24 px-6 md:px-10 bg-[#f5f2ed]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-[#18181b] mb-4">The Beginning</h2>
              <p className="text-[#6b7280] leading-relaxed">
                Ty Lewis grew up in Stone Mountain, Georgia, raised by his grandparents while his mother pursued her college degree. That early chapter—shaped by resilience, community, and the power of people showing up for each other—became the foundation for everything that followed.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#18181b] mb-4">Building a Foundation</h2>
              <p className="text-[#6b7280] leading-relaxed">
                After thriving as a student leader at Rock Island High School—excelling in band, basketball, and National Honor Society—Ty earned a full scholarship to Black Hawk Community College. He went on to build a career spanning banking, real estate investing, and community leadership, developing a toolkit that blends financial acumen with people-first strategy.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#18181b] mb-4">The Mission Today</h2>
              <p className="text-[#6b7280] leading-relaxed">
                Today, Ty is one of the most sought-after voices on what it really takes to lead, grow, and leave a legacy. Whether on stage, in a boardroom, or one-on-one with an emerging leader, he brings the same thing every time: honesty, clarity, and a commitment to delivering real results.
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-7 border border-[#e5e1db]">
              <div className="text-sm font-bold text-[#18181b] mb-5">Quick Facts</div>
              <div className="space-y-4">
                {[
                  ["Origin", "Stone Mountain, GA"],
                  ["Education", "Black Hawk Community College"],
                  ["Background", "Banking & Real Estate"],
                  ["Specialty", "Leadership & Mental Health"],
                  ["Reach", "National Speaker"],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between text-sm border-b border-[#e5e1db] pb-3 last:border-0 last:pb-0">
                    <span className="text-[#6b7280]">{label}</span>
                    <span className="font-semibold text-[#18181b] text-right max-w-[140px]">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0d7a5e] rounded-2xl p-7 text-white">
              <div className="text-sm font-bold mb-3">Ready to work together?</div>
              <p className="text-white/80 text-xs leading-relaxed mb-5">
                Whether you need a keynote, a strategy session, or a long-term mentor—let&apos;s talk.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#0d7a5e] text-sm font-semibold rounded-lg hover:bg-[#f0f9f5] transition-colors"
              >
                Book a Call
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-5">
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path d="M1 10L10 1M10 1H3M10 1V8" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#0d7a5e] uppercase">Core Principles</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#18181b] leading-tight mb-14">
            The Principles I Follow<br />
            to Guide Every{" "}
            <span className="font-[var(--font-playfair)] italic font-semibold">Decision</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: "Client-Centric Approach",
                desc: "Driving industry expertise, tailored solutions, and reliable service that creates lasting positive impact and sustainable success.",
                img: "linear-gradient(135deg, #b8cec6 0%, #7aada3 100%)",
              },
              {
                title: "Integrity & Transparency",
                desc: "We communicate openly and hold high standards of honesty and trust in all strategic decisions and client partnerships.",
                img: "linear-gradient(135deg, #c8d5c0 0%, #8aaa80 100%)",
              },
              {
                title: "Collaboration & Partnership",
                desc: "We leverage collaborative thinking with proven frameworks—giving clients the confidence to move forward decisively.",
                img: "linear-gradient(135deg, #c0c8d8 0%, #8090b8 100%)",
              },
            ].map((v) => (
              <div key={v.title} className="rounded-2xl overflow-hidden border border-[#e5e1db]">
                <div className="h-40 relative" style={{ background: v.img }}>
                  {/* Replace with actual images */}
                </div>
                <div className="p-6 bg-white">
                  <div className="w-7 h-7 bg-[#edf7f3] rounded-lg flex items-center justify-center mb-3">
                    <span className="text-[#0d7a5e] text-xs font-bold">◆</span>
                  </div>
                  <h3 className="text-base font-bold text-[#18181b] mb-2">{v.title}</h3>
                  <p className="text-sm text-[#6b7280] leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
