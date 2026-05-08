"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function PartnerSection() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "circOut" as const }}
          >
            <div className="flex items-center gap-2 mb-5">
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <path d="M1 10L10 1M10 1H3M10 1V8" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#0d7a5e] uppercase">
                About Ty
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#18181b] leading-tight">
              Your Strategic Partner<br />
              For Smarter Business{" "}
              <span className="font-[var(--font-playfair)] italic font-semibold">Growth</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.15, duration: 0.6, ease: "circOut" as const }}
            className="text-[#6b7280] leading-relaxed text-base"
          >
            Ty Lewis brings a wealth of real-world experience in banking, real
            estate, and community leadership. He&apos;s committed to helping
            individuals and organizations build sustainable strategies that drive
            measurable results.
          </motion.p>
        </div>

        {/* Two-card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Card 1 — story/image */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: "circOut" as const }}
            className="relative rounded-2xl overflow-hidden min-h-[320px] md:min-h-[380px]"
            style={{ background: "linear-gradient(135deg, #b8cec6 0%, #8aada3 100%)" }}
          >
            {/* Replace with <Image src="/ty-speaking.jpg" fill alt="Ty Lewis speaking" className="object-cover" /> */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#18181b]/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="text-white font-bold text-xl mb-2">
                Committed to Your{" "}
                <span className="font-[var(--font-playfair)] italic">Success</span>
              </div>
              <p className="text-white/80 text-sm leading-relaxed mb-5">
                To empower businesses with strategic guidance, tailored solutions, and hands-on support that drive sustainable growth.
              </p>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["#c8d8d2", "#b0c8c0", "#98b8b0"].map((c, i) => (
                    <div key={i} className="w-7 h-7 rounded-full border-2 border-white/30" style={{ background: c }} />
                  ))}
                </div>
                <span className="text-white/70 text-xs">500+ individuals served</span>
              </div>
            </div>
          </motion.div>

          {/* Card 2 — CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.12, duration: 0.7, ease: "circOut" as const }}
            className="relative rounded-2xl overflow-hidden min-h-[320px] md:min-h-[380px]"
            style={{ background: "linear-gradient(135deg, #7ab8a8 0%, #4d9a88 100%)" }}
          >
            {/* Replace with <Image src="/ty-consulting.jpg" fill alt="Ty Lewis consulting" className="object-cover" /> */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a5e45]/80 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="text-white font-bold text-xl mb-3">
                Real Experience,<br />Real{" "}
                <span className="font-[var(--font-playfair)] italic">Results</span>
              </div>
              <p className="text-white/80 text-sm leading-relaxed mb-5">
                Banking. Real estate. Community leadership. Ty draws on
                all of it to help you build something that lasts.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#0d7a5e] text-sm font-semibold rounded-lg hover:bg-[#f0f9f5] transition-colors"
              >
                Read More
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
