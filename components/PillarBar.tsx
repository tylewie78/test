"use client";
import { motion } from "framer-motion";

const pillars = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="3" stroke="#0d7a5e" strokeWidth="1.5"/>
        <path d="M9 1v2M9 15v2M1 9h2M15 9h2M3.2 3.2l1.4 1.4M13.4 13.4l1.4 1.4M3.2 14.8l1.4-1.4M13.4 4.6l1.4-1.4" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Discovery & Research",
    desc: "We identify essential insights to shape clear, sustainable strategy.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M3 15V9l6-7 6 7v6" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="6.5" y="10" width="5" height="5" rx="0.5" stroke="#0d7a5e" strokeWidth="1.5"/>
      </svg>
    ),
    title: "Strategic Planning",
    desc: "We set focused strategies that guide your business forward.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M3 9l4 4 8-8" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="9" cy="9" r="7.5" stroke="#0d7a5e" strokeWidth="1.5"/>
      </svg>
    ),
    title: "Execution & Delivery",
    desc: "We use strategic influence to achieve clearly measurable goals.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M2 12l4-4 4 4 4-6" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 6h2v2" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Review & Optimization",
    desc: "We assess, refine, and improve for better long-term results.",
  },
];

export default function PillarBar() {
  return (
    <section className="bg-[#f5f2ed] border-y border-[#e5e1db] py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 divide-y sm:divide-y-0 lg:divide-x divide-[#e5e1db]">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "circOut" as const }}
              className="flex items-start gap-4 px-0 py-6 lg:px-8 lg:py-0 first:pl-0 last:pr-0"
            >
              <div className="mt-0.5 p-2 bg-[#edf7f3] rounded-lg shrink-0">{p.icon}</div>
              <div>
                <div className="text-sm font-semibold text-[#18181b] mb-1">{p.title}</div>
                <p className="text-xs text-[#6b7280] leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
