import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Keynote Speaking — Ty Lewis",
  description: "Book Ty Lewis for your next keynote. Engaging talks on leadership, mental health, and resilience for conferences, schools, and corporate events.",
};

const benefits = [
  "Custom-tailored talk aligned to your theme and audience",
  "Pre-event strategy call to ensure maximum relevance",
  "Engaging delivery that holds attention from start to finish",
  "Actionable frameworks your audience can apply immediately",
  "Available virtually and in-person nationwide",
  "Post-event follow-up resources for your team",
];

const topics = [
  { title: "Leadership Development", desc: "Building the mindset and habits that separate good leaders from great ones." },
  { title: "Mental Health in the Workplace", desc: "Destigmatizing mental health and building cultures where people thrive." },
  { title: "Resilience & Adversity", desc: "Drawing on real experience to show what it looks like to keep going." },
  { title: "Building Your Village", desc: "The power of community, mentorship, and the people who shape your path." },
  { title: "Youth & Emerging Leaders", desc: "Tailored talks for high school and college students stepping into their purpose." },
  { title: "Financial Literacy", desc: "Real-world money principles drawn from years in banking and real estate." },
];

export default function KeynoteSpeakingPage() {
  return (
    <main>
      <Nav />

      {/* Hero */}
      <section className="pt-32 pb-0 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-[#6b7280] mb-8">
            <Link href="/" className="hover:text-[#0d7a5e] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-[#0d7a5e] transition-colors">Services</Link>
            <span>/</span>
            <span className="text-[#18181b] font-medium">Keynote Speaking</span>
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
                Keynote{" "}
                <span className="font-[var(--font-playfair)] italic font-semibold">Speaking</span>
              </h1>
              <p className="text-[#6b7280] text-lg leading-relaxed mb-8">
                Keynote speaking guidance helps organizations identify opportunities, build strategic frameworks, and enhance their team performance with confident, focused execution.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-[#0d7a5e] text-white text-sm font-semibold rounded-lg hover:bg-[#0a6b51] transition-colors">
                  Book Ty
                </Link>
                <Link href="/services" className="inline-flex items-center gap-2 px-6 py-3 border border-[#e5e1db] text-[#18181b] text-sm font-semibold rounded-lg hover:border-[#0d7a5e] transition-colors">
                  Back to Services
                </Link>
              </div>
            </div>

            {/* Photo */}
            <div
              className="relative aspect-[16/10] rounded-2xl overflow-hidden"
              style={{ background: "linear-gradient(135deg, #b8cec6 0%, #7aada3 60%, #5a9990 100%)" }}
            >
              {/* Replace with: <Image src="/ty-speaking-stage.jpg" fill alt="Ty Lewis speaking" className="object-cover" /> */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#18181b]/20 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-6 md:px-10 bg-[#f5f2ed]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-12">
            {/* Market Research section */}
            <div>
              <h2 className="text-2xl font-bold text-[#18181b] mb-4">
                Audience Research &amp; Message Alignment
              </h2>
              <p className="text-[#6b7280] leading-relaxed mb-4">
                Audience research and message alignment provide insights that let Ty craft strategy by understanding your attendees&apos; challenges, goals, and expectations. He then builds a talk that speaks directly to where they are and where they need to go.
              </p>
              <p className="text-[#6b7280] leading-relaxed">
                Comprehensive alignment ensures your keynote stays ahead of the curve—delivering content that is emotionally resonant, practically actionable, and uniquely relevant to your event.
              </p>
            </div>

            {/* Key Benefits */}
            <div>
              <h2 className="text-2xl font-bold text-[#18181b] mb-6">Key Benefits</h2>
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

            {/* Quote */}
            <blockquote className="border-l-4 border-[#0d7a5e] pl-6 py-2">
              <p className="text-lg font-semibold text-[#18181b] italic leading-relaxed mb-3">
                &ldquo;Building a Thriving Audience Requires Clarity, Strategy, and Disciplined Action. Optimize Resources, Deliver Exceptional Outcomes, and Maintain Sustainable Growth.&rdquo;
              </p>
              <footer className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#edf7f3] flex items-center justify-center">
                  <span className="text-[#0d7a5e] font-bold text-xs">TL</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#18181b]">Ty Lewis</div>
                  <div className="text-xs text-[#6b7280]">Professional Speaker</div>
                </div>
              </footer>
            </blockquote>
          </div>

          {/* Sidebar */}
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
              <div className="text-sm font-bold mb-2">Ready to Book?</div>
              <p className="text-white/80 text-xs leading-relaxed mb-5">
                Let&apos;s talk about your event, your audience, and what kind of impact you want to create.
              </p>
              <Link href="/contact" className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#0d7a5e] text-sm font-semibold rounded-lg hover:bg-[#f0f9f5] transition-colors w-full justify-center">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Speaking Topics */}
      <section className="py-20 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-5">
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path d="M1 10L10 1M10 1H3M10 1V8" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#0d7a5e] uppercase">Topics</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#18181b] mb-10">
            What Ty Speaks{" "}
            <span className="font-[var(--font-playfair)] italic font-semibold">About</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {topics.map((t) => (
              <div key={t.title} className="p-6 rounded-2xl bg-[#f5f2ed] border border-[#e5e1db]">
                <div className="w-7 h-7 bg-[#edf7f3] rounded-lg flex items-center justify-center mb-4">
                  <span className="text-[#0d7a5e] text-xs">◆</span>
                </div>
                <h3 className="text-sm font-bold text-[#18181b] mb-2">{t.title}</h3>
                <p className="text-xs text-[#6b7280] leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="py-16 px-6 md:px-10 bg-[#f5f2ed] border-t border-[#e5e1db]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-[#18181b]">Related Services</h2>
            <Link href="/services" className="text-sm font-semibold text-[#0d7a5e] hover:underline">All Services →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: "Business Consulting", href: "/services/business-consulting", desc: "Strategic guidance rooted in real-world banking and real estate.", img: "linear-gradient(135deg, #c8d5c0 0%, #8aaa80 100%)" },
              { title: "Mentorship & Coaching", href: "/services/mentorship", desc: "One-on-one development for serious, motivated individuals.", img: "linear-gradient(135deg, #c0c8d8 0%, #8090b8 100%)" },
            ].map((s) => (
              <Link key={s.href} href={s.href} className="group flex items-center gap-5 bg-white rounded-2xl p-5 border border-[#e5e1db] hover:border-[#0d7a5e]/30 hover:shadow-sm transition-all">
                <div className="w-16 h-16 rounded-xl shrink-0" style={{ background: s.img }} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-[#18181b] group-hover:text-[#0d7a5e] transition-colors mb-1">{s.title}</div>
                  <p className="text-xs text-[#6b7280] leading-relaxed">{s.desc}</p>
                </div>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0 text-[#6b7280] group-hover:text-[#0d7a5e] transition-colors">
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
