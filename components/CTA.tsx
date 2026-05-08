"use client";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className="relative rounded-3xl overflow-hidden border border-[#1e1e2e] bg-[#111118] px-8 py-20 md:px-20 md:py-28 text-center"
        >
          {/* Glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(200,168,110,0.10) 0%, transparent 70%)",
            }}
          />
          {/* Corner lines */}
          <div className="absolute top-0 left-0 w-24 h-24 border-t border-l border-[#c8a86e]/15 rounded-tl-3xl" />
          <div className="absolute bottom-0 right-0 w-24 h-24 border-b border-r border-[#c8a86e]/15 rounded-br-3xl" />

          <span className="relative text-[11px] font-semibold tracking-[0.28em] text-[#c8a86e] uppercase mb-6 block">
            Let&apos;s Talk
          </span>
          <h2
            className="relative font-bold text-white mb-6 leading-tight"
            style={{ fontSize: "clamp(36px, 6vw, 72px)" }}
          >
            Ready to Elevate?
          </h2>
          <p className="relative text-[#60608a] text-lg max-w-lg mx-auto mb-10 leading-relaxed">
            Whether you need a speaker, a strategist, or a mentor—let&apos;s
            figure out what&apos;s possible for you, your team, or your
            organization.
          </p>
          <div className="relative flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="mailto:ty@tylewie.com"
              className="inline-flex items-center justify-center px-10 py-4 text-sm font-semibold rounded-full bg-[#c8a86e] text-[#09090f] hover:bg-[#e8d5a8] transition-all hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto"
            >
              Schedule a Call
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center px-10 py-4 text-sm font-semibold rounded-full border border-[#1e1e2e] text-[#f5f5fa] hover:border-[#c8a86e]/40 hover:bg-[#1a1a28] transition-all w-full sm:w-auto"
            >
              View Services
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
