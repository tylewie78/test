"use client";
import { motion } from "framer-motion";

const EASE = "circOut" as const;

export default function Hero() {
  return (
    <section className="pt-16 min-h-screen bg-white flex flex-col">
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 md:px-10 grid grid-cols-1 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_480px] gap-0">

        {/* Left column */}
        <div className="flex flex-col justify-center py-20 lg:py-24 pr-0 lg:pr-16">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6, ease: EASE }}
            className="flex items-center gap-2 mb-7"
          >
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path d="M1 10L10 1M10 1H3M10 1V8" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#0d7a5e] uppercase">
              Professional Speaker &amp; Consultant
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.7, ease: EASE }}
            className="text-[clamp(40px,5.5vw,72px)] font-bold text-[#18181b] leading-[1.05] tracking-tight mb-6"
          >
            Build Real Talk,<br />
            Deliver Real{" "}
            <span className="font-[var(--font-playfair)] italic font-semibold text-[#0d7a5e]">
              Results.
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.36, duration: 0.6, ease: EASE }}
            className="text-base md:text-lg text-[#6b7280] leading-relaxed max-w-md mb-9"
          >
            Effective and relevant digital content, information, books, and
            keynotes to inspire audiences and drive sustainable growth.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.6, ease: EASE }}
          >
            <a
              href="#contact"
              className="inline-flex items-center px-7 py-3.5 text-sm font-semibold rounded-lg bg-[#0d7a5e] text-white hover:bg-[#0a6b51] transition-colors"
            >
              Book a Free Call
            </a>
          </motion.div>

          {/* Social proof row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex items-center gap-4 mt-12"
          >
            <div className="flex -space-x-2">
              {["#b8c9c0", "#a8bfb5", "#98b5aa"].map((c, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white" style={{ background: c }} />
              ))}
            </div>
            <div>
              <div className="text-xs font-semibold text-[#18181b]">Trusted by 500+ individuals</div>
              <div className="flex items-center gap-0.5 mt-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="10" height="10" viewBox="0 0 10 10" fill="#f59e0b">
                    <path d="M5 1l1.2 2.4L9 3.9 6.9 5.9l.5 2.7L5 7.3l-2.4 1.3.5-2.7L1 3.9l2.8-.5L5 1z"/>
                  </svg>
                ))}
                <span className="text-[10px] text-[#6b7280] ml-1">5.0 / 5.0</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right column */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: EASE }}
          className="relative hidden lg:flex flex-col"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-[#e8f2ed] rounded-bl-3xl" />

          {/* Floating stat card — top right */}
          <div className="absolute top-10 right-6 z-10 bg-white rounded-2xl shadow-lg p-5 w-48">
            <div className="text-[10px] font-semibold text-[#6b7280] uppercase tracking-wider mb-2">
              Impact Ratio
            </div>
            <div className="text-3xl font-bold text-[#0d7a5e] mb-0.5">85%</div>
            <div className="text-[10px] text-[#6b7280]">vs. the Previous Year</div>
            <div className="mt-3 pt-3 border-t border-[#f0ede8]">
              <div className="text-[10px] font-semibold text-[#18181b] mb-1">Focused Strategy</div>
              <div className="text-[10px] text-[#6b7280] leading-snug">
                We streamline your approach to deliver results consistently.
              </div>
            </div>
          </div>

          {/* Photo placeholder */}
          <div
            className="relative flex-1 mx-4 mt-16 mb-0 rounded-t-2xl overflow-hidden min-h-[480px]"
            style={{ background: "linear-gradient(160deg, #c8d8d2 0%, #9ab8ae 60%, #7aa49a 100%)" }}
          >
            {/* Replace with: <Image src="/ty-photo.jpg" fill alt="Ty Lewis" className="object-cover object-top" /> */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4">
                <div className="text-[10px] font-semibold text-[#0d7a5e] uppercase tracking-wider mb-1">
                  Ty Lewis
                </div>
                <div className="text-sm font-bold text-[#18181b]">Speaker · Consultant · Mentor</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
