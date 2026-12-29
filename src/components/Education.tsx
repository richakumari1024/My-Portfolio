"use client";

import React from "react";
import { motion } from "framer-motion";
import { BarChart3, BookOpen, Calendar, GraduationCap } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { MOTION_EASE, StaggerContainer, StaggerItem } from "./motion";

export default function Education() {
  const { education } = PORTFOLIO_DATA;
  const courseworkChips = education.courseworkSummary
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.68, delay: 0.14, ease: MOTION_EASE.editorial }}
      whileHover={{ y: -3 }}
      className="group relative overflow-hidden bg-[#EEF1E8] border border-[#DDE2D5] hover:border-[#5D8D42]/45 rounded-[22px] p-6 sm:p-7 shadow-[0_12px_32px_-24px_rgba(12,45,32,0.22)] hover:shadow-[0_20px_42px_-24px_rgba(12,45,32,0.3)] transition-all duration-300"
    >
      {/* Subtle architectural building watermark illustration */}
      <img
        src="/images/education-building.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-4 bottom-0 top-0 h-full w-[58%] object-cover object-right opacity-45 mix-blend-multiply transition-transform duration-700 group-hover:scale-[1.03]"
      />
      {/* Left gradient to ensure crisp text readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EEF1E8] via-[#EEF1E8]/85 to-transparent"
      />

      <div className="relative z-10">
        {/* Heading with independent icon entrance */}
        <div className="flex items-center gap-2.5 mb-4">
          <motion.span
            initial={{ opacity: 0, rotate: -14, scale: 0.8 }}
            whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              type: "spring",
              stiffness: 320,
              damping: 20,
              delay: 0.28,
            }}
            className="inline-flex transition-transform duration-300 group-hover:-translate-y-0.5"
          >
            <GraduationCap className="w-6.5 h-6.5 text-[#123C28] stroke-[1.8]" />
          </motion.span>
          <h3 className="font-serif text-[1.45rem] sm:text-[1.55rem] font-bold text-[#171B16] tracking-[-0.01em]">
            {education.heading}
          </h3>
        </div>

        {/* Degree & Institution */}
        <div className="text-[1.06rem] sm:text-[1.12rem] font-bold text-[#171B16] leading-snug">
          {education.degree}
        </div>
        <p className="mt-1.5 text-[0.9rem] sm:text-[0.93rem] leading-[1.58] text-[#3E4239] max-w-[44ch]">
          {education.institution}{" "}
          <span className="mx-1.5 text-[#123C28]/40">|</span>
          {education.university}
        </p>

        {/* Verified Dates & CGPA */}
        <div className="mt-4 pt-3.5 border-t border-[#123C28]/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.87rem] text-[#2E322A]">
          <div className="inline-flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#123C28] shrink-0" />
            <span className="font-medium tabular-nums">
              {education.startYear} – {education.expectedYear}
            </span>
          </div>

          <span className="hidden sm:inline-block h-4 w-[1px] bg-[#123C28]/18" />

          <div className="inline-flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#123C28] shrink-0" />
            <span className="tabular-nums">
              <strong className="font-semibold text-[#171B16]">CGPA:</strong>{" "}
              {education.cgpa}
            </span>
          </div>
        </div>

        {/* Coursework summary with staggered chips */}
        <div className="mt-3.5 flex items-start gap-2 text-[0.85rem] text-[#2E322A]">
          <BookOpen className="w-4 h-4 text-[#123C28] shrink-0 mt-1" />
          <div className="flex flex-wrap items-center gap-1.5">
            <strong className="font-semibold text-[#171B16] mr-0.5">
              Relevant Coursework:
            </strong>
            <StaggerContainer
              stagger={0.055}
              delay={0.28}
              className="inline-flex flex-wrap gap-1.5"
            >
              {courseworkChips.map((chip) => (
                <StaggerItem key={chip} y={6}>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[0.76rem] font-medium bg-[#FDF9F2]/80 border border-[#D4DACB] text-[#1E241C]">
                    {chip}
                  </span>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
