"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Cpu, Layers, Trophy } from "lucide-react";
import { PORTFOLIO_DATA, type StatItem } from "@/data/portfolio";
import { CountUp, MOTION_EASE } from "./motion";

function StatIcon({ icon }: { icon: StatItem["icon"] }) {
  const cls =
    "w-7 h-7 sm:w-8 sm:h-8 text-[#123C28] stroke-[1.75] transition-transform duration-250 group-hover:-translate-y-0.5 group-hover:scale-105";
  switch (icon) {
    case "trophy":
      return <Trophy className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "cpu":
      return <Cpu className={cls} />;
    case "code":
      return <Code2 className={cls} />;
  }
}

export default function Stats() {
  return (
    <section
      aria-label="Quick Statistics"
      className="relative z-20 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-12 sm:pb-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.99 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.62, ease: MOTION_EASE.editorial }}
        className="bg-[#FDF9F2] border border-[#E2DACB] rounded-2xl sm:rounded-full shadow-[0_14px_40px_-24px_rgba(12,45,32,0.28)] px-4 sm:px-6 py-4 sm:py-5"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-5 lg:gap-y-0">
          {PORTFOLIO_DATA.stats.map((stat, idx) => (
            <div key={stat.id} className="relative flex items-center justify-center">
              {/* Progressive vertical divider reveal on desktop */}
              {idx > 0 && (
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleY: 0, opacity: 0 }}
                  whileInView={{ scaleY: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.16 + idx * 0.08,
                    ease: MOTION_EASE.editorial,
                  }}
                  className="hidden lg:block absolute left-0 top-1 bottom-1 w-[1px] bg-[#E2DACB] origin-center"
                />
              )}

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.48,
                  delay: 0.08 + idx * 0.09,
                  ease: MOTION_EASE.editorial,
                }}
                className={`group w-full flex items-center justify-center gap-3.5 sm:gap-4 px-3 sm:px-6 py-1.5 transition-colors duration-200 ${
                  idx % 2 === 0 ? "border-r border-[#E2DACB]/80 lg:border-r-0" : ""
                } ${
                  idx < 2
                    ? "border-b border-[#E2DACB]/70 pb-5 lg:border-b-0 lg:pb-1.5"
                    : ""
                }`}
              >
                <motion.div
                  initial={{ scale: 0.72, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    type: "spring",
                    stiffness: 340,
                    damping: 22,
                    delay: 0.12 + idx * 0.09,
                  }}
                  className="shrink-0 flex items-center justify-center"
                >
                  <StatIcon icon={stat.icon} />
                </motion.div>

                <div className="min-w-0">
                  <div className="font-sans font-bold text-[1.25rem] sm:text-[1.45rem] leading-[1.15] text-[#171B16] tracking-[-0.015em]">
                    {stat.numericTarget !== undefined ? (
                      <CountUp
                        target={stat.numericTarget}
                        suffix={stat.suffix}
                      />
                    ) : (
                      stat.value
                    )}
                  </div>
                  <div className="text-[0.8rem] sm:text-[0.84rem] text-[#62645B] font-medium mt-0.5 leading-snug">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
