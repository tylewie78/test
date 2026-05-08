"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ExpertiseSection() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "circOut" as const }}
        >
          <div className="flex items-center gap-2 mb-5">
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path d="M1 10L10 1M10 1H3M10 1V8" stroke="#0d7a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#0d7a5e] uppercase">
              Our Expertise
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#18181b] leading-tight mb-12">
            Deep Expertise<br />
            For Real Business{" "}
            <span className="font-[var(--font-playfair)] italic font-semibold">Growth</span>
          </h2>

          {/* Availability / booking card */}
          <div className="bg-[#f5f2ed] rounded-2xl p-7 border border-[#e5e1db]">
            <div className="text-sm font-bold text-[#18181b] mb-5">Schedule A Consultation</div>
            <div className="text-xs text-[#6b7280] mb-4">
              Ty is available during the hours below. Book directly to explore how we can help.
            </div>
            <div className="space-y-2 mb-6">
              {[
                ["Monday – Thursday", "09:00–16:00"],
                ["Friday", "09:00–13:00"],
                ["Saturday & Sunday", "09:30–10:30"],
              ].map(([day, hours]) => (
                <div key={day} className="flex items-center justify-between text-xs">
                  <span className="text-[#6b7280]">{day}</span>
                  <span className="font-semibold text-[#18181b]">{hours}</span>
                </div>
              ))}
            </div>
            <Link
              href="/contact"
              className="w-full inline-flex items-center justify-center px-5 py-3 bg-[#0d7a5e] text-white text-sm font-semibold rounded-lg hover:bg-[#0a6b51] transition-colors"
            >
              Get Appointment
            </Link>
          </div>
        </motion.div>

        {/* Right — photo */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: 0.15, duration: 0.7, ease: "circOut" as const }}
          className="relative aspect-[4/5] rounded-2xl overflow-hidden"
          style={{ background: "linear-gradient(150deg, #b0cac2 0%, #7aada3 50%, #5a9990 100%)" }}
        >
          {/* Replace with: <Image src="/ty-photo.jpg" fill alt="Ty Lewis" className="object-cover object-top" /> */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#18181b]/30 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="bg-white rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#edf7f3] flex items-center justify-center">
                  <span className="text-[#0d7a5e] font-bold text-xs">TL</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-[#18181b]">Ty Lewis</div>
                  <div className="text-[10px] text-[#6b7280]">Speaker · Consultant · Mentor</div>
                </div>
                <div className="ml-auto">
                  <div className="text-[10px] font-semibold text-[#0d7a5e]">Available</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
