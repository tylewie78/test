"use client";
import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Connect",
    desc: "Reach out and share your vision, challenge, or goals. We'll talk through what you need and figure out together if there's a fit.",
  },
  {
    num: "02",
    title: "Strategize",
    desc: "We map out a clear, honest plan built around your specific situation. No cookie-cutter playbooks—just what actually works.",
  },
  {
    num: "03",
    title: "Execute",
    desc: "Show up, deliver, and measure real outcomes. Ty brings the same energy and accountability to every engagement, every time.",
  },
];

export default function Process() {
  return (
    <section
      id="speaking"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#111118] border-y border-[#1e1e2e]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "circOut" }}
          className="max-w-xl mb-20"
        >
          <span className="text-[11px] font-semibold tracking-[0.28em] text-[#c8a86e] uppercase mb-4 block">
            Process
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            How We Work
            <br />
            Together
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 relative">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.15,
                ease: "circOut",
              }}
              className="relative"
            >
              {/* Connector (desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(100%_-_0px)] w-full h-px bg-[#1e1e2e] z-0" style={{ width: "calc(100% - 64px)", left: "64px" }} />
              )}

              <div className="relative z-10 flex flex-col md:items-start items-start gap-6">
                <div className="w-16 h-16 rounded-full border border-[#c8a86e]/30 bg-[#09090f] flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-[#c8a86e]">
                    {step.num}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#60608a] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
