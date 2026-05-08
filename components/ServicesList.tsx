"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const services = [
  {
    num: "01",
    tags: ["Leadership", "Resilience"],
    title: "Keynote Speaking",
    desc: "Engaging talks that challenge, inspire, and move audiences to action—at conferences, schools, and corporate events.",
    href: "/services/keynote-speaking",
    img: "linear-gradient(135deg, #b8cec6 0%, #7aada3 100%)",
  },
  {
    num: "02",
    tags: ["Strategy", "Finance"],
    title: "Business Consulting",
    desc: "Strategic guidance grounded in real-world banking and real estate experience. No fluff—just what works.",
    href: "/services/business-consulting",
    img: "linear-gradient(135deg, #c8d5c0 0%, #8aaa80 100%)",
  },
  {
    num: "03",
    tags: ["Development", "Accountability"],
    title: "Mentorship & Coaching",
    desc: "One-on-one development for individuals serious about growth—whether building a career or launching a business.",
    href: "/services/mentorship",
    img: "linear-gradient(135deg, #c0c8d8 0%, #8090b8 100%)",
  },
];

export default function ServicesList() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 md:px-10 bg-[#f5f2ed]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "circOut" as const }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="flex items-center gap-2 mb-5">
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <path d="M1 10L10 1M10 1H3M10 1V8" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#0d7a5e] uppercase">
                Digital Solutions
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#18181b] leading-tight">
              Strategic Services<br />
              Built for Real Business{" "}
              <span className="font-[var(--font-playfair)] italic font-semibold">Impact</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#e5e1db] bg-white text-sm font-semibold text-[#18181b] rounded-lg hover:border-[#0d7a5e] hover:text-[#0d7a5e] transition-colors shrink-0"
          >
            All Services
          </Link>
        </motion.div>

        {/* Service rows */}
        <div className="space-y-3">
          {services.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: "circOut" as const }}
            >
              <Link
                href={s.href}
                className="group flex flex-col sm:flex-row items-start sm:items-center gap-5 bg-white rounded-2xl p-6 border border-[#e5e1db] hover:border-[#0d7a5e]/30 hover:shadow-md transition-all"
              >
                {/* Tags + title */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {s.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold tracking-wider uppercase text-[#0d7a5e] bg-[#edf7f3] px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="text-base font-bold text-[#18181b] group-hover:text-[#0d7a5e] transition-colors mb-1">
                    {s.title}
                  </div>
                  <p className="text-sm text-[#6b7280] leading-relaxed max-w-xl">{s.desc}</p>
                </div>

                {/* Image */}
                <div
                  className="w-full sm:w-28 h-24 sm:h-20 rounded-xl shrink-0 overflow-hidden"
                  style={{ background: s.img }}
                />

                {/* Arrow */}
                <div className="hidden sm:flex w-9 h-9 rounded-full border border-[#e5e1db] items-center justify-center text-[#6b7280] group-hover:border-[#0d7a5e] group-hover:text-[#0d7a5e] group-hover:bg-[#edf7f3] transition-all shrink-0">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
