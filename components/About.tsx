"use client";
import { motion } from "framer-motion";

const stats = [
  { num: "10+", label: "Years Experience" },
  { num: "100+", label: "Speaking Events" },
  { num: "500+", label: "Individuals Mentored" },
  { num: "3", label: "Areas of Expertise" },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 px-6 md:px-12 border-t border-[#1e1e2e]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Image column */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: "circOut" }}
          className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#111118] border border-[#1e1e2e] order-2 lg:order-1"
        >
          {/* Gradient background — replace with <Image src="your-photo.jpg" fill alt="Ty Lewis" className="object-cover" /> */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, #1a1a2e 0%, #16162a 40%, #0e0e1c 100%)",
            }}
          />
          {/* Subtle grid texture */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(#c8a86e 1px, transparent 1px), linear-gradient(90deg, #c8a86e 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          {/* Corner accent */}
          <div className="absolute top-8 right-8 w-16 h-16 border border-[#c8a86e]/20 rounded-full" />
          <div className="absolute top-10 right-10 w-12 h-12 border border-[#c8a86e]/10 rounded-full" />
          {/* Bottom label */}
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#09090f] via-[#09090f]/60 to-transparent">
            <div className="text-[11px] font-semibold tracking-[0.25em] text-[#c8a86e] uppercase mb-2">
              Ty Lewis
            </div>
            <div className="text-white font-bold text-lg leading-snug">
              Speaker · Consultant · Mentor
            </div>
          </div>
        </motion.div>

        {/* Content column */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.15, ease: "circOut" }}
          className="order-1 lg:order-2"
        >
          <span className="text-[11px] font-semibold tracking-[0.28em] text-[#c8a86e] uppercase mb-4 block">
            About
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-8">
            From the Block
            <br />
            to the Boardroom
          </h2>
          <p className="text-[#60608a] leading-relaxed mb-5 text-base">
            Ty Lewis grew up in Stone Mountain, Georgia, raised by his
            grandparents while his mother pursued her college degree—a
            foundation of resilience that would come to define his entire
            approach to life and leadership.
          </p>
          <p className="text-[#60608a] leading-relaxed mb-10 text-base">
            After thriving as a student leader at Rock Island High School—
            excelling in band, basketball, and National Honor Society—Ty earned
            a full scholarship to Black Hawk Community College. He built a
            career spanning banking, real estate investing, and community
            leadership. Today, he&apos;s one of the most sought-after voices on
            what it really takes to lead, grow, and leave a legacy.
          </p>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div
                key={s.label}
                className="p-5 rounded-xl border border-[#1e1e2e] bg-[#111118]"
              >
                <div className="text-2xl font-bold text-white mb-1">
                  {s.num}
                </div>
                <div className="text-[11px] text-[#60608a] font-medium">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
