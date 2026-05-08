"use client";
import { motion } from "framer-motion";

const items = [
  "Keynote Speaking",
  "Business Consulting",
  "Leadership Development",
  "Mental Health Advocacy",
  "Real Estate Investing",
  "Community Building",
  "Youth Mentorship",
  "Strategic Planning",
  "Banking & Finance",
  "Personal Development",
];

export default function Ticker() {
  return (
    <div className="py-5 border-y border-[#1e1e2e] bg-[#111118] overflow-hidden">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="flex gap-0 whitespace-nowrap will-change-transform"
      >
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center">
            <span className="text-[11px] font-semibold tracking-[0.2em] text-[#60608a] uppercase px-6">
              {item}
            </span>
            <span className="text-[#c8a86e] text-[8px]">◆</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
