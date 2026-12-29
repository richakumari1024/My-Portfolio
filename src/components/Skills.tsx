"use client";

import React from "react";
import { motion } from "framer-motion";
import { BarChart2, BrainCircuit, Code2, Database, Settings } from "lucide-react";
import { PORTFOLIO_DATA, type SkillCategory } from "@/data/portfolio";
import { MOTION_EASE, StaggerContainer, StaggerItem } from "./motion";

function SkillIcon({ icon }: { icon: SkillCategory["icon"] }) {
  const base = "w-5.5 h-5.5 text-[#123C28] stroke-[1.85] transition-all duration-300";
  switch (icon) {
    case "code":
      // Subtle scale & crisp horizontal nudge
      return <Code2 className={`${base} group-hover:scale-110 group-hover:translate-x-0.5`} />;
    case "chart":
      // Gentle upward bar lift
      return <BarChart2 className={`${base} group-hover:-translate-y-1`} />;
    case "brain":
      // Restrained single pulse feel
      return <BrainCircuit className={`${base} group-hover:scale-112`} />;
    case "database":
      // Slight subtle tilt
      return <Database className={`${base} group-hover:-rotate-6 group-hover:scale-105`} />;
    case "settings":
      // Smooth gear rotation
      return <Settings className={`${base} group-hover:rotate-45`} />;
  }
}

export default function Skills() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-10 sm:py-12 lg:py-14"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Heading + rule draw */}
        <div className="flex items-center gap-4 mb-6 sm:mb-7">
          <motion.h2
            id="skills-heading"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, ease: MOTION_EASE.editorial }}
            className="font-serif text-[clamp(1.75rem,2.4vw,2.15rem)] font-bold text-[#171B16] tracking-[-0.015em] shrink-0"
          >
            {skills.heading}
          </motion.h2>
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.14, ease: MOTION_EASE.editorial }}
            className="h-[1px] w-14 bg-[#171B16]/30 origin-left"
          />
        </div>

        {/* Five distinct responsive editorial skill panels with proportional desktop tracks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-[0.82fr_1.22fr_1.16fr_1.04fr_1.02fr] gap-4">
          {skills.categories.map((category, idx) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.52,
                delay: idx * 0.065,
                ease: MOTION_EASE.editorial,
              }}
              className="group flex flex-col bg-[#F1EBDD]/82 hover:bg-[#FDF9F2] border border-[#E2DACB] hover:border-[#5D8D42]/50 rounded-[18px] p-4.5 sm:p-5 transition-all duration-300 shadow-[0_10px_24px_-22px_rgba(12,45,32,0.32)] hover:shadow-[0_16px_34px_-22px_rgba(12,45,32,0.36)] hover:-translate-y-0.5"
            >
              <div className="flex items-start gap-3 mb-4 min-h-[2.6rem]">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    type: "spring",
                    stiffness: 340,
                    damping: 22,
                    delay: 0.1 + idx * 0.065,
                  }}
                  className="shrink-0 mt-0.5 w-8.5 h-8.5 rounded-xl bg-[#E7E6D9] group-hover:bg-[#EEF1E8] flex items-center justify-center transition-colors duration-300"
                >
                  <SkillIcon icon={category.icon} />
                </motion.div>
                <h3 className="text-[0.94rem] font-bold leading-[1.28] text-[#171B16]">
                  {category.title}
                </h3>
              </div>

              <StaggerContainer
                stagger={0.04}
                delay={0.14 + idx * 0.05}
                className="flex flex-wrap gap-2"
              >
                {category.skills.map((skill) => (
                  <StaggerItem key={skill} y={8}>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[0.78rem] font-medium text-[#171B16] bg-[#FDF9F2] border border-[#DDD5C4] group-hover:border-[#5D8D42]/35 hover:!bg-[#123C28] hover:!text-[#FDF9F2] hover:!border-[#123C28] hover:-translate-y-0.5 transition-all duration-200 cursor-default">
                      {skill}
                    </span>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
