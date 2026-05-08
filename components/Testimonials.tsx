"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Ty has a rare ability to connect with any audience—from high school students to C-suite executives. He doesn't just speak; he shifts how people see themselves.",
    name: "Monique R.",
    title: "Director of Programming, Community Foundation",
  },
  {
    quote:
      "His insights on leadership aren't theoretical—they're lived. Ty brings a level of authenticity that most speakers only pretend to have. The room was locked in from start to finish.",
    name: "Derek J.",
    title: "CEO, Midwest Consulting Group",
  },
  {
    quote:
      "Working with Ty one-on-one completely changed how I approach building my business. The clarity I got in two sessions was worth more than months of trying to figure it out alone.",
    name: "Aaliyah T.",
    title: "Entrepreneur & Brand Founder",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "circOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-[11px] font-semibold tracking-[0.28em] text-[#c8a86e] uppercase mb-4 block">
              Testimonials
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              What People Say
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.12,
                ease: "circOut",
              }}
              className="p-8 rounded-2xl border border-[#1e1e2e] bg-[#111118] flex flex-col justify-between min-h-[280px]"
            >
              <div>
                <div className="text-5xl text-[#c8a86e]/25 font-serif leading-none mb-5 select-none">
                  &ldquo;
                </div>
                <p className="text-[#f5f5fa]/80 text-sm leading-relaxed">
                  {t.quote}
                </p>
              </div>
              <div className="mt-8">
                <div className="h-px bg-[#1e1e2e] mb-6" />
                <div className="text-sm font-semibold text-white">{t.name}</div>
                <div className="text-[11px] text-[#60608a] mt-1">{t.title}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
