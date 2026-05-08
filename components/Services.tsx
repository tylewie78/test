"use client";
import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    title: "Keynote Speaking",
    desc: "Engaging, honest talks that challenge assumptions, spark real conversations, and move audiences to action. Designed for conferences, schools, corporate events, and everything in between.",
    tags: ["Leadership", "Mental Health", "Resilience"],
  },
  {
    num: "02",
    title: "Business Consulting",
    desc: "Strategic guidance grounded in real-world banking and real estate experience. No fluff—just clear frameworks and direct feedback that help you build and grow with intention.",
    tags: ["Strategy", "Finance", "Real Estate"],
  },
  {
    num: "03",
    title: "Mentorship & Coaching",
    desc: "One-on-one development for individuals who are serious about growth. Whether you're building a career, launching a business, or finding your voice—Ty meets you where you are.",
    tags: ["Development", "Career", "Accountability"],
  },
];

const ArrowIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path
      d="M2 10L10 2M10 2H4M10 2V8"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "circOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-[11px] font-semibold tracking-[0.28em] text-[#c8a86e] uppercase mb-4 block">
              Services
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              How I Can
              <br />
              Help You
            </h2>
          </div>
          <p className="text-[#60608a] max-w-xs leading-relaxed text-sm md:text-base">
            Three areas of expertise, one clear mission: helping people and
            organizations operate at their highest level.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.12,
                ease: "circOut",
              }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group relative p-8 rounded-2xl border border-[#1e1e2e] bg-[#111118] hover:border-[#c8a86e]/25 transition-colors cursor-default"
            >
              <div className="text-[11px] font-bold tracking-[0.22em] text-[#c8a86e] mb-8">
                {s.num}
              </div>
              <h3 className="text-xl font-bold text-white mb-4 leading-snug">
                {s.title}
              </h3>
              <p className="text-sm text-[#60608a] leading-relaxed mb-8">
                {s.desc}
              </p>
              <div className="flex flex-wrap gap-2 mb-10">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-semibold tracking-widest uppercase text-[#60608a] border border-[#1e1e2e] px-3 py-1.5 rounded-full group-hover:border-[#c8a86e]/20 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="absolute bottom-8 right-8 w-8 h-8 rounded-full border border-[#1e1e2e] flex items-center justify-center text-[#60608a] group-hover:border-[#c8a86e]/40 group-hover:text-[#c8a86e] transition-all">
                <ArrowIcon />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
