"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { MOTION_EASE, StaggerContainer, StaggerItem } from "./motion";

export default function Coursework() {
  const { coursework } = PORTFOLIO_DATA;

  return (
    <motion.aside
      initial={{ opacity: 0, x: 22 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.62, delay: 0.14, ease: MOTION_EASE.editorial }}
      className="bg-[#FDF9F2]/80 border border-[#E2DACB] hover:border-[#5D8D42]/45 rounded-[20px] p-5 sm:p-6 shadow-[0_10px_28px_-24px_rgba(12,45,32,0.28)] transition-colors duration-300"
    >
      <div className="flex items-center gap-2.5 mb-4">
        <motion.span
          initial={{ scale: 0.8, rotate: -8, opacity: 0 }}
          whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            type: "spring",
            stiffness: 320,
            damping: 20,
            delay: 0.24,
          }}
          className="inline-flex"
        >
          <BookOpen className="w-5.5 h-5.5 text-[#123C28] stroke-[1.85]" />
        </motion.span>
        <h3 className="font-serif text-[1.4rem] sm:text-[1.5rem] font-bold text-[#171B16] tracking-[-0.01em]">
          {coursework.heading}
        </h3>
      </div>

      <StaggerContainer
        stagger={0.055}
        delay={0.22}
        className="flex flex-wrap gap-2.5"
      >
        {coursework.items.map((course) => (
          <StaggerItem key={course} y={8}>
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-[0.84rem] font-medium text-[#171B16] bg-[#F1EBDD] border border-[#DFD7C8] hover:border-[#5D8D42]/50 hover:bg-[#EEF1E8] hover:-translate-y-0.5 transition-all duration-200 cursor-default">
              {course}
            </span>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </motion.aside>
  );
}
