import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Consulting — Ty Lewis",
  description: "Strategic business consulting grounded in real-world banking and real estate experience. Clarity, focus, and measurable results.",
};

const benefits = [
  "Business strategy development and road-mapping",
  "Financial planning and investment guidance",
  "Market analysis and competitive research",
  "Risk management and mitigation planning",
  "Leadership team alignment and coaching",
  "Ongoing advisory retainer options available",
];

export default function BusinessConsultingPage() {
  return (
    <main>
      <Nav />

      <section className="pt-32 pb-0 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-[#6b7280] mb-8">
            <Link href="/" className="hover:text-[#0d7a5e] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-[#0d7a5e] transition-colors">Services</Link>
            <span>/</span>
            <span className="text-[#18181b] font-medium">Business Consulting</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pb-20">
            <div>
              <div className="flex items-center gap-2 mb-5">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <path d="M1 10L10 1M10 1H3M10 1V8" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#0d7a5e] uppercase">Service Detail</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-[#18181b] leading-tight mb-6">
                Financial Advisory<br />&amp;{" "}
                <span className="font-[var(--font-playfair)] italic font-semibold">Planning</span>
              </h1>
              <p className="text-[#6b7280] text-lg leading-relaxed mb-8">
                Financial advisory and planning guide organizations to manage resources, minimize risks, and drive growth through tested frameworks built from real banking and real estate experience.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-[#0d7a5e] text-white text-sm font-semibold rounded-lg hover:bg-[#0a6b51] transition-colors">
                  Start a Conversation
                </Link>
                <Link href="/services" className="inline-flex items-center gap-2 px-6 py-3 border border-[#e5e1db] text-[#18181b] text-sm font-semibold rounded-lg hover:border-[#0d7a5e] transition-colors">
                  Back to Services
                </Link>
              </div>
            </div>
            <div
              className="relative aspect-[16/10] rounded-2xl overflow-hidden"
              style={{ background: "linear-gradient(135deg, #b8cec0 0%, #7aad90 60%, #5a997a 100%)" }}
            >
              {/* Replace with: <Image src="/ty-consulting.jpg" fill alt="Ty Lewis consulting" className="object-cover" /> */}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-10 bg-[#f5f2ed]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-2xl font-bold text-[#18181b] mb-4">Market Research &amp; Competitive Analysis</h2>
              <p className="text-[#6b7280] leading-relaxed mb-4">
                Market research and competitive analysis provide insights that let smart business strategies drive better decisions—by studying industry dynamics, competitor positioning, customer demands, and emerging trends. We adapt effectively using qualitative and quantitative data, definitive insights, and advanced analysis to support your informed decision-making.
              </p>
              <p className="text-[#6b7280] leading-relaxed">
                Comprehensive research ensures your business stays ahead of market shifts, creating actionable intelligence for growth, innovation, and superior market positioning.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#18181b] mb-6">Key Benefits For Our Clients</h2>
              <div className="space-y-3">
                {benefits.map((b) => (
                  <div key={b} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-[#e5e1db]">
                    <div className="w-5 h-5 rounded-full bg-[#edf7f3] flex items-center justify-center shrink-0 mt-0.5">
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1.5 4l2 2 3-3" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="text-sm text-[#18181b]">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <blockquote className="border-l-4 border-[#0d7a5e] pl-6 py-2">
              <p className="text-lg font-semibold text-[#18181b] italic leading-relaxed mb-3">
                &ldquo;Building a Thriving Business Requires Clarity, Strategy, and Disciplined Action. Optimize Resources, Deliver Exceptional Outcomes, and Maintain Sustainable Growth.&rdquo;
              </p>
              <footer className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#edf7f3] flex items-center justify-center">
                  <span className="text-[#0d7a5e] font-bold text-xs">TL</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#18181b]">Ty Lewis</div>
                  <div className="text-xs text-[#6b7280]">Business Consultant</div>
                </div>
              </footer>
            </blockquote>

            {/* CRM tips */}
            <div>
              <h2 className="text-2xl font-bold text-[#18181b] mb-5">Client Relationship Management Tips</h2>
              <div className="space-y-4">
                {[
                  ["Track Customer Feedback Regularly", "Collect input systematically, reviewing feedback regularly to identify customer preferences and areas for improvement."],
                  ["Personalize Communication", "Stay agile by tailoring messages and offers to customer segments, advancing personalization across all channels."],
                  ["Reward Loyal Clients", "Train your team to recognize repeat customers, building trust, retention, and long-term client satisfaction."],
                  ["Address Issues Promptly", "Evaluate complaints and respond efficiently to maintain satisfaction and strengthen your brand reputation."],
                ].map(([title, desc]) => (
                  <div key={title as string} className="flex gap-4 p-5 bg-white rounded-xl border border-[#e5e1db]">
                    <div className="w-2 h-2 rounded-full bg-[#0d7a5e] mt-2 shrink-0" />
                    <div>
                      <div className="text-sm font-bold text-[#18181b] mb-1">{title}</div>
                      <p className="text-xs text-[#6b7280] leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-7 border border-[#e5e1db]">
              <div className="text-sm font-bold text-[#18181b] mb-5">What&apos;s Included</div>
              <div className="space-y-3">
                {["Financial Planning & Advisory", "Billing Fit for Clients", "Budgeting and Investment Tips"].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-[#6b7280]">
                    <div className="w-4 h-4 rounded bg-[#edf7f3] flex items-center justify-center shrink-0">
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M1.5 4l2 2 3-3" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-[#0d7a5e] rounded-2xl p-7 text-white">
              <div className="text-sm font-bold mb-2">Ready to Get Clarity?</div>
              <p className="text-white/80 text-xs leading-relaxed mb-5">
                Book a free strategy session and let&apos;s map out a plan built around your goals.
              </p>
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-[#0d7a5e] text-sm font-semibold rounded-lg hover:bg-[#f0f9f5] transition-colors w-full">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 md:px-10 bg-white border-t border-[#e5e1db]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-[#18181b]">Related Services</h2>
            <Link href="/services" className="text-sm font-semibold text-[#0d7a5e] hover:underline">All Services →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: "Keynote Speaking", href: "/services/keynote-speaking", desc: "Engaging talks that move audiences to action.", img: "linear-gradient(135deg, #b8cec6 0%, #7aada3 100%)" },
              { title: "Mentorship & Coaching", href: "/services/mentorship", desc: "One-on-one development for serious growth.", img: "linear-gradient(135deg, #c0c8d8 0%, #8090b8 100%)" },
            ].map((s) => (
              <Link key={s.href} href={s.href} className="group flex items-center gap-5 bg-[#f5f2ed] rounded-2xl p-5 border border-[#e5e1db] hover:border-[#0d7a5e]/30 transition-all">
                <div className="w-16 h-16 rounded-xl shrink-0" style={{ background: s.img }} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-[#18181b] group-hover:text-[#0d7a5e] transition-colors mb-1">{s.title}</div>
                  <p className="text-xs text-[#6b7280]">{s.desc}</p>
                </div>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0 text-[#6b7280]">
                  <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
