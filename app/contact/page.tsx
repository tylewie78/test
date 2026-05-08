import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Ty Lewis",
  description: "Book Ty Lewis for speaking, consulting, or mentorship. Get in touch today.",
};

export default function ContactPage() {
  return (
    <main>
      <Nav />

      <section className="pt-32 pb-24 px-6 md:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-[#6b7280] mb-8">
            <Link href="/" className="hover:text-[#0d7a5e] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#18181b] font-medium">Contact</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <div>
              <div className="flex items-center gap-2 mb-5">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <path d="M1 10L10 1M10 1H3M10 1V8" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-[11px] font-semibold tracking-[0.18em] text-[#0d7a5e] uppercase">Get in Touch</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-[#18181b] leading-tight mb-6">
                Let&apos;s Start a{" "}
                <span className="font-[var(--font-playfair)] italic font-semibold">Conversation</span>
              </h1>
              <p className="text-[#6b7280] leading-relaxed text-lg mb-10">
                Whether you&apos;re looking to book a keynote, start a consulting engagement, or explore mentorship—reach out and let&apos;s figure out what&apos;s possible together.
              </p>

              {/* Contact info cards */}
              <div className="space-y-4">
                {[
                  {
                    label: "Email",
                    value: "ty@tylewie.com",
                    href: "mailto:ty@tylewie.com",
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect x="1" y="3" width="14" height="10" rx="1.5" stroke="#0d7a5e" strokeWidth="1.4"/>
                        <path d="M1.5 4L8 9.5l6.5-5.5" stroke="#0d7a5e" strokeWidth="1.4" strokeLinecap="round"/>
                      </svg>
                    ),
                  },
                  {
                    label: "Instagram",
                    value: "@tylewie",
                    href: "https://instagram.com/tylewie",
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect x="1" y="1" width="14" height="14" rx="4" stroke="#0d7a5e" strokeWidth="1.4"/>
                        <circle cx="8" cy="8" r="3" stroke="#0d7a5e" strokeWidth="1.4"/>
                        <circle cx="11.5" cy="4.5" r="0.8" fill="#0d7a5e"/>
                      </svg>
                    ),
                  },
                  {
                    label: "LinkedIn",
                    value: "linkedin.com/in/tylewie",
                    href: "https://linkedin.com/in/tylewie",
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect x="1" y="1" width="14" height="14" rx="2" stroke="#0d7a5e" strokeWidth="1.4"/>
                        <path d="M5 7v4M5 5v.5M8 11V8.5c0-1 .5-1.5 1.5-1.5S11 7.5 11 8.5V11" stroke="#0d7a5e" strokeWidth="1.4" strokeLinecap="round"/>
                      </svg>
                    ),
                  },
                ].map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 p-5 bg-[#f5f2ed] rounded-xl border border-[#e5e1db] hover:border-[#0d7a5e]/40 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#edf7f3] flex items-center justify-center shrink-0">
                      {c.icon}
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold tracking-wider uppercase text-[#6b7280] mb-0.5">{c.label}</div>
                      <div className="text-sm font-semibold text-[#18181b] group-hover:text-[#0d7a5e] transition-colors">{c.value}</div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Availability */}
              <div className="mt-8 p-6 bg-[#f5f2ed] rounded-2xl border border-[#e5e1db]">
                <div className="text-sm font-bold text-[#18181b] mb-4">Availability</div>
                <div className="space-y-2">
                  {[
                    ["Monday – Thursday", "09:00 – 16:00"],
                    ["Friday", "09:00 – 13:00"],
                    ["Saturday & Sunday", "09:30 – 10:30"],
                  ].map(([day, hours]) => (
                    <div key={day} className="flex justify-between text-sm">
                      <span className="text-[#6b7280]">{day}</span>
                      <span className="font-semibold text-[#18181b]">{hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — form */}
            <div className="bg-[#f5f2ed] rounded-2xl p-8 md:p-10 border border-[#e5e1db]">
              <div className="text-lg font-bold text-[#18181b] mb-6">Send a Message</div>
              <form className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-[#18181b] block mb-1.5">First Name</label>
                    <input
                      type="text"
                      placeholder="John"
                      className="w-full px-4 py-3 bg-white border border-[#e5e1db] rounded-lg text-sm text-[#18181b] placeholder:text-[#b0b0b0] focus:outline-none focus:border-[#0d7a5e] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#18181b] block mb-1.5">Last Name</label>
                    <input
                      type="text"
                      placeholder="Smith"
                      className="w-full px-4 py-3 bg-white border border-[#e5e1db] rounded-lg text-sm text-[#18181b] placeholder:text-[#b0b0b0] focus:outline-none focus:border-[#0d7a5e] transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#18181b] block mb-1.5">Email</label>
                  <input
                    type="email"
                    placeholder="john@company.com"
                    className="w-full px-4 py-3 bg-white border border-[#e5e1db] rounded-lg text-sm text-[#18181b] placeholder:text-[#b0b0b0] focus:outline-none focus:border-[#0d7a5e] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#18181b] block mb-1.5">I&apos;m interested in</label>
                  <select className="w-full px-4 py-3 bg-white border border-[#e5e1db] rounded-lg text-sm text-[#18181b] focus:outline-none focus:border-[#0d7a5e] transition-colors appearance-none">
                    <option value="">Select a service...</option>
                    <option value="speaking">Keynote Speaking</option>
                    <option value="consulting">Business Consulting</option>
                    <option value="mentorship">Mentorship & Coaching</option>
                    <option value="other">Other / General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#18181b] block mb-1.5">Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell Ty about your event, challenge, or goals..."
                    className="w-full px-4 py-3 bg-white border border-[#e5e1db] rounded-lg text-sm text-[#18181b] placeholder:text-[#b0b0b0] focus:outline-none focus:border-[#0d7a5e] transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-3.5 bg-[#0d7a5e] text-white text-sm font-semibold rounded-lg hover:bg-[#0a6b51] transition-colors"
                >
                  Send Message
                </button>
                <p className="text-[10px] text-[#6b7280] text-center">
                  Ty typically responds within 1–2 business days.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
