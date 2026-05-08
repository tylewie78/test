"use client";
import { motion } from "framer-motion";

const EASE = "circOut" as const;

function FadeUp({
  delay = 0,
  children,
  className,
}: {
  delay?: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const stats = [
  { num: "100+", label: "Speaking Engagements" },
  { num: "10+", label: "Years of Experience" },
  { num: "500+", label: "Lives Impacted" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-24 pb-16 overflow-hidden">
      {/* Background radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 70% 40%, rgba(200,168,110,0.06) 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 w-[480px] h-[480px] opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(200,168,110,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto w-full">
        {/* Eyebrow */}
        <FadeUp delay={0.2} className="flex items-center gap-3 mb-8">
          <div className="h-px w-10 bg-[#c8a86e]" />
          <span className="text-[11px] font-semibold tracking-[0.28em] text-[#c8a86e] uppercase">
            Speaker · Consultant · Mentor
          </span>
        </FadeUp>

        {/* Headline */}
        <FadeUp delay={0.35}>
          <h1
            className="font-bold leading-[0.93] tracking-tight text-white mb-8 max-w-4xl"
            style={{ fontSize: "clamp(52px, 9vw, 112px)" }}
          >
            Real Talk.
            <br />
            <span className="text-[#c8a86e]">Real Results.</span>
          </h1>
        </FadeUp>

        {/* Subtext */}
        <FadeUp delay={0.5}>
          <p className="text-lg md:text-xl text-[#60608a] max-w-lg leading-relaxed mb-10">
            Ty Lewis helps leaders, organizations, and emerging talent cut
            through the noise—with strategy rooted in lived experience and
            delivered with honesty.
          </p>
        </FadeUp>

        {/* CTAs */}
        <FadeUp delay={0.65} className="flex flex-col sm:flex-row gap-3">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 text-sm font-semibold rounded-full bg-[#c8a86e] text-[#09090f] hover:bg-[#e8d5a8] transition-all hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto"
          >
            Work With Me
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center px-8 py-4 text-sm font-semibold rounded-full border border-[#1e1e2e] text-[#f5f5fa] hover:border-[#c8a86e]/40 hover:bg-[#1a1a28] transition-all w-full sm:w-auto"
          >
            View Services
          </a>
        </FadeUp>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7, ease: "circOut" }}
          className="mt-20 pt-8 border-t border-[#1e1e2e] grid grid-cols-3 gap-6 sm:gap-10 max-w-lg"
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-2xl md:text-3xl font-bold text-white">
                {s.num}
              </div>
              <div className="text-[11px] text-[#60608a] mt-1 leading-snug">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.22em] text-[#60608a] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[#60608a] to-transparent"
        />
      </motion.div>
    </section>
  );
}
