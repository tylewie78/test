"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function CTA() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-10 bg-[#f5f2ed]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "circOut" as const }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-white rounded-3xl p-10 md:p-16 border border-[#e5e1db] overflow-hidden relative"
        >
          {/* Subtle teal glow top-right */}
          <div className="pointer-events-none absolute top-0 right-0 w-80 h-80 bg-[#0d7a5e]/5 rounded-full blur-3xl" />

          <div className="relative">
            <div className="flex items-center gap-2 mb-5">
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <path d="M1 10L10 1M10 1H3M10 1V8" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#0d7a5e] uppercase">
                Let&apos;s Talk
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#18181b] leading-tight mb-5">
              Strategy That{" "}
              <span className="font-[var(--font-playfair)] italic font-semibold">Works</span>
            </h2>
            <p className="text-[#6b7280] leading-relaxed text-base max-w-md">
              The value Ty brings to each goal goes far beyond strategies and solutions.
              He&apos;s rooted in how you feel and takes every step to align with your
              business goals.
            </p>
          </div>

          <div className="relative space-y-5">
            {[
              { icon: "◆", title: "Strategic Alignment", desc: "Every solution is shaped around your unique story and vision." },
              { icon: "◆", title: "Long-Term Impact", desc: "We deliver sustainable solutions that drive growth beyond the engagement." },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 p-5 bg-[#f5f2ed] rounded-xl border border-[#e5e1db]">
                <span className="text-[#0d7a5e] text-xs mt-1">◆</span>
                <div>
                  <div className="text-sm font-semibold text-[#18181b] mb-1">{item.title}</div>
                  <div className="text-xs text-[#6b7280] leading-relaxed">{item.desc}</div>
                </div>
              </div>
            ))}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0d7a5e] text-white text-sm font-semibold rounded-lg hover:bg-[#0a6b51] transition-colors"
            >
              Get Started
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <path d="M1 10L10 1M10 1H3M10 1V8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
