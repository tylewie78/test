"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Ty has a rare ability to connect with any audience—from high school students to C-suite executives. He doesn't just speak; he shifts how people see themselves.",
    name: "Monique R.",
    title: "Director of Programming, Community Foundation",
  },
  {
    quote: "His insights on leadership aren't theoretical—they're lived. Ty brings a level of authenticity that most speakers only pretend to have.",
    name: "Derek J.",
    title: "CEO, Midwest Consulting Group",
  },
  {
    quote: "Working with Ty one-on-one completely changed how I approach building my business. The clarity I got in two sessions was invaluable.",
    name: "Aaliyah T.",
    title: "Entrepreneur & Brand Founder",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "circOut" as const }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 mb-5">
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path d="M1 10L10 1M10 1H3M10 1V8" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#0d7a5e] uppercase">
              Why Choose Ty
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#18181b] leading-tight">
            Why Clients Trust Us<br />
            To Move Their Business{" "}
            <span className="font-[var(--font-playfair)] italic font-semibold">Forward</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: "circOut" as const }}
              className="bg-[#f5f2ed] rounded-2xl p-8 border border-[#e5e1db] flex flex-col"
            >
              <div className="text-4xl text-[#0d7a5e]/20 font-serif leading-none mb-5 select-none">&ldquo;</div>
              <p className="text-[#18181b] text-sm leading-relaxed flex-1 mb-8">{t.quote}</p>
              <div className="pt-5 border-t border-[#e5e1db] flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#edf7f3] flex items-center justify-center text-[#0d7a5e] font-bold text-xs shrink-0">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#18181b]">{t.name}</div>
                  <div className="text-[11px] text-[#6b7280]">{t.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
