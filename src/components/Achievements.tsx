"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Code2, Trophy } from "lucide-react";
import { PORTFOLIO_DATA, type AchievementItem } from "@/data/portfolio";
import Coursework from "./Coursework";
import { CountUp, MOTION_EASE } from "./motion";

function AchievementIcon({ icon }: { icon: AchievementItem["icon"] }) {
  const cls =
    "w-7 h-7 text-[#123C28] stroke-[1.75] shrink-0 transition-transform duration-250 group-hover:-translate-y-0.5 group-hover:scale-105";
  switch (icon) {
    case "trophy":
      return <Trophy className={cls} />;
    case "award":
      return <Award className={cls} />;
    case "code":
      return <Code2 className={cls} />;
  }
}

export default function Achievements() {
  const { achievements } = PORTFOLIO_DATA;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-10 sm:py-12 lg:py-14 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1.52fr_1fr] gap-8 lg:gap-10 items-start">
          {/* LEFT — Experience & Achievements horizontal editorial row */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <motion.h2
                id="experience-heading"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, ease: MOTION_EASE.editorial }}
                className="font-serif text-[clamp(1.6rem,2.3vw,2.05rem)] font-bold text-[#171B16] tracking-[-0.015em] shrink-0"
              >
                {achievements.heading}
              </motion.h2>
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: 0.14, ease: MOTION_EASE.editorial }}
                className="h-[1px] w-14 bg-[#171B16]/30 origin-left"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[0.88fr_1.32fr] gap-6 sm:gap-0 pt-1">
              {achievements.items.map((item, idx) => (
                <div key={item.id} className="relative">
                  {/* Progressive vertical separator */}
                  {idx > 0 && (
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleY: 0, opacity: 0 }}
                      whileInView={{ scaleY: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.18 + idx * 0.1,
                        ease: MOTION_EASE.editorial,
                      }}
                      className="hidden sm:block absolute left-0 top-0.5 bottom-0.5 w-[1px] bg-[#D9D0BE] origin-top"
                    />
                  )}

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.52,
                      delay: 0.1 + idx * 0.1,
                      ease: MOTION_EASE.editorial,
                    }}
                    className={`group flex items-start gap-3.5 ${
                      idx > 0
                        ? "sm:pl-6 pt-5 border-t border-[#E2DACB] sm:pt-0 sm:border-t-0"
                        : "sm:pr-5"
                    } ${idx === 1 ? "sm:pr-5" : ""}`}
                  >
                    <motion.div
                      initial={{ scale: 0.72, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 20,
                        delay: 0.14 + idx * 0.1,
                      }}
                      className="mt-0.5"
                    >
                      <AchievementIcon icon={item.icon} />
                    </motion.div>
                    <div className="min-w-0">
                      <h3 className="text-[1.02rem] font-bold text-[#171B16] leading-[1.28]">
                        {item.title === "5+" ? (
                          <CountUp target={5} suffix="+" />
                        ) : (
                          item.title
                        )}
                      </h3>
                      <p className="mt-1 text-[0.86rem] leading-[1.45] text-[#3F433B]">
                        {item.subtitle}
                      </p>
                      {item.meta && (
                        <p className="text-[0.84rem] text-[#62645B] mt-0.5">
                          {item.meta}
                        </p>
                      )}
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Relevant Coursework Supporting Panel */}
          <Coursework />
        </div>
      </div>
    </section>
  );
}
