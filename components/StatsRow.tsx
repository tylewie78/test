"use client";
import { motion } from "framer-motion";

const stats = [
  { num: "100+", label: "Speaking Engagements", sublabel: "Across the country" },
  { num: "500+", label: "Lives Impacted", sublabel: "Time and time again" },
  { num: "10+", label: "Years Experience", sublabel: "Precision planning, results" },
  { num: "50+", label: "Organizations Served", sublabel: "Partners in Growth" },
];

export default function StatsRow() {
  return (
    <section className="bg-[#f5f2ed] border-y border-[#e5e1db] py-14">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x-0 lg:divide-x divide-[#e5e1db]">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "circOut" as const }}
              className="text-center lg:text-left lg:pl-10 first:pl-0"
            >
              <div className="text-3xl md:text-4xl font-bold text-[#0d7a5e] mb-1">{s.num}</div>
              <div className="text-sm font-semibold text-[#18181b] mb-0.5">{s.label}</div>
              <div className="text-xs text-[#6b7280]">{s.sublabel}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
