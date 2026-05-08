import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentorship & Coaching — Ty Lewis",
  description: "One-on-one mentorship and coaching with Ty Lewis for emerging leaders, entrepreneurs, and professionals serious about growth.",
};

const benefits = [
  "Weekly or bi-weekly 1:1 sessions (60 minutes)",
  "Custom goal setting and accountability framework",
  "Career transition and professional development support",
  "Personal brand strategy and positioning",
  "Business launch and scaling guidance",
  "Direct access via messaging between sessions",
];

const formats = [
  { title: "90-Day Accelerator", desc: "Intensive short-term engagement for a specific goal, transition, or launch." },
  { title: "Ongoing Retainer", desc: "Monthly sessions for sustained accountability and long-term growth." },
  { title: "Group Cohort", desc: "Small group format (4–6 people) for collaborative development." },
  { title: "Single Strategy Session", desc: "One focused session to get unstuck and move forward with clarity." },
];

export default function MentorshipPage() {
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
            <span className="text-[#18181b] font-medium">Mentorship & Coaching</span>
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
                Mentorship &amp;{" "}
                <span className="font-[var(--font-playfair)] italic font-semibold">Coaching</span>
              </h1>
              <p className="text-[#6b7280] text-lg leading-relaxed mb-8">
                One-on-one development for individuals who are serious about growth. Whether you&apos;re building a career, launching a business, or finding your voice—Ty meets you exactly where you are.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-[#0d7a5e] text-white text-sm font-semibold rounded-lg hover:bg-[#0a6b51] transition-colors">
                  Apply to Work with Ty
                </Link>
                <Link href="/services" className="inline-flex items-center gap-2 px-6 py-3 border border-[#e5e1db] text-[#18181b] text-sm font-semibold rounded-lg hover:border-[#0d7a5e] transition-colors">
                  Back to Services
                </Link>
              </div>
            </div>
            <div
              className="relative aspect-[16/10] rounded-2xl overflow-hidden"
              style={{ background: "linear-gradient(135deg, #bcc0d8 0%, #8090b8 60%, #6070a8 100%)" }}
            >
              {/* Replace with: <Image src="/ty-mentoring.jpg" fill alt="Ty Lewis mentoring" className="object-cover" /> */}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-10 bg-[#f5f2ed]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-2xl font-bold text-[#18181b] mb-4">The Ty Lewis Approach</h2>
              <p className="text-[#6b7280] leading-relaxed mb-4">
                Most mentorship is passive—occasional advice from someone who&apos;s been there. Ty&apos;s approach is different. It&apos;s structured, accountable, and built around your specific goals, challenges, and timeline. No cookie-cutter playbooks. No generic frameworks.
              </p>
              <p className="text-[#6b7280] leading-relaxed">
                Every engagement starts with a deep-dive conversation to understand where you are and where you&apos;re trying to go. From there, Ty helps you build a clear, honest roadmap—and holds you accountable to actually executing it.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#18181b] mb-6">What You Get</h2>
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
                &ldquo;Growth isn&apos;t a destination—it&apos;s a practice. My job is to make sure you&apos;re practicing the right things, with the right support, at the right pace.&rdquo;
              </p>
              <footer className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#edf7f3] flex items-center justify-center">
                  <span className="text-[#0d7a5e] font-bold text-xs">TL</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#18181b]">Ty Lewis</div>
                  <div className="text-xs text-[#6b7280]">Mentor & Coach</div>
                </div>
              </footer>
            </blockquote>
          </div>

          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-7 border border-[#e5e1db]">
              <div className="text-sm font-bold text-[#18181b] mb-5">Engagement Formats</div>
              <div className="space-y-4">
                {formats.map((f) => (
                  <div key={f.title} className="pb-4 border-b border-[#e5e1db] last:border-0 last:pb-0">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#0d7a5e]" />
                      <div className="text-xs font-bold text-[#18181b]">{f.title}</div>
                    </div>
                    <p className="text-xs text-[#6b7280] leading-relaxed pl-3.5">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-[#0d7a5e] rounded-2xl p-7 text-white">
              <div className="text-sm font-bold mb-2">Spots Are Limited</div>
              <p className="text-white/80 text-xs leading-relaxed mb-5">
                Ty takes on a small number of mentorship clients at a time to ensure quality. Apply now to check availability.
              </p>
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-[#0d7a5e] text-sm font-semibold rounded-lg hover:bg-[#f0f9f5] transition-colors w-full">
                Apply Now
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
              { title: "Business Consulting", href: "/services/business-consulting", desc: "Strategic guidance from real-world experience.", img: "linear-gradient(135deg, #c8d5c0 0%, #8aaa80 100%)" },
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
