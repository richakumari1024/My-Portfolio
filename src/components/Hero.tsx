"use client";

import React from "react";
import { motion, useTransform } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  AnimatedUnderline,
  MOTION_EASE,
  MagneticButton,
  usePointerParallax,
} from "./motion";

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const { x, y, handleMouseMove, handleMouseLeave } = usePointerParallax(12);
  // Subtle opposite-depth ambient glow shift
  const glowX = useTransform(x, (v) => v * -1.4);
  const glowY = useTransform(y, (v) => v * -1.2);
  const chipX = useTransform(x, (v) => v * 1.35);
  const chipY = useTransform(y, (v) => v * 1.15);

  const scrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("projects");
    if (target) {
      const yPos = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, yPos), behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative pt-24 sm:pt-28 lg:pt-28 pb-6 sm:pb-8 lg:pb-6 overflow-x-clip"
    >
      {/* Subtle warm ambient sunlight wash with counter-parallax */}
      <motion.div
        aria-hidden="true"
        style={{ x: glowX, y: glowY }}
        className="pointer-events-none absolute top-0 right-0 w-[62%] h-[92%] bg-[radial-gradient(ellipse_at_top_right,rgba(255,248,230,0.92),rgba(248,241,231,0)_72%)] will-change-transform"
      />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* LEFT EDITORIAL COLUMN — Choreographed Cinematic Entrance */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col items-start pt-2 lg:pt-4 lg:pb-6">
            {/* 0–0.28s — Eyebrow + Horizontal Rule Draw */}
            <div className="flex items-center gap-3.5 mb-5">
              <motion.span
                initial={{ opacity: 0.3, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, ease: MOTION_EASE.editorial }}
                className="text-[0.72rem] sm:text-[0.78rem] font-semibold tracking-[0.2em] uppercase text-[#171B16]/80"
              >
                {PORTFOLIO_DATA.brand.eyebrow}
              </motion.span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, delay: 0.1, ease: MOTION_EASE.editorial }}
                className="h-[1px] w-12 sm:w-16 bg-[#171B16]/35 origin-left"
              />
            </div>

            {/* 0.08–0.5s — Primary Serif Headline (Progressive Masked Reveal) */}
            <h1 className="font-serif text-[#171B16] font-semibold leading-[1.03] tracking-[-0.02em]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.42, delay: 0.06, ease: MOTION_EASE.editorial }}
                  className="block text-[clamp(2.4rem,4.4vw,3.85rem)] font-medium"
                >
                  {PORTFOLIO_DATA.hero.greeting}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1.5">
                <motion.span
                  initial={{ y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.48, delay: 0.14, ease: MOTION_EASE.editorial }}
                  className="block text-[clamp(2.85rem,5.4vw,4.7rem)] font-bold text-[#123C28] mt-0.5"
                >
                  {PORTFOLIO_DATA.hero.name}
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 22,
                      delay: 0.42,
                    }}
                    className="inline-block text-[#123C28]"
                  >
                    .
                  </motion.span>
                </motion.span>
              </span>
            </h1>

            {/* 0.22–0.62s — Secondary Headline + Animated Lime Underline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: MOTION_EASE.editorial }}
              className="mt-5 font-serif text-[clamp(1.38rem,2.15vw,1.9rem)] leading-[1.24] text-[#171B16] font-medium max-w-[26ch]"
            >
              <span className="block">{PORTFOLIO_DATA.hero.subheadLead}</span>
              <span className="relative inline-block italic font-bold text-[#123C28] mt-0.5">
                {PORTFOLIO_DATA.hero.subheadAccent}
                <AnimatedUnderline
                  immediate
                  delay={0.44}
                  duration={0.55}
                  strokeWidth={6}
                  className="absolute -bottom-1 left-0 w-full h-[9px] text-[#C5E96B] -z-10"
                />
              </span>
            </motion.p>

            {/* 0.30–0.65s — Description Fade Up */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.3, ease: MOTION_EASE.editorial }}
              className="mt-5 text-[0.98rem] sm:text-[1.03rem] leading-[1.68] text-[#4C4F46] max-w-[44ch]"
            >
              {PORTFOLIO_DATA.hero.description}
            </motion.p>

            {/* 0.36–0.72s — Sequential Magnetic CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: 0.36, ease: MOTION_EASE.editorial }}
              >
                <MagneticButton strength={5}>
                  <a
                    href="#projects"
                    onClick={scrollToProjects}
                    className="group inline-flex items-center gap-2.5 bg-[#123C28] hover:bg-[#0C2D20] text-[#FDF9F2] text-[0.9375rem] font-medium px-6.5 py-3.5 rounded-full transition-all duration-250 shadow-[0_10px_24px_-12px_rgba(12,45,32,0.58)] hover:shadow-[0_14px_28px_-10px_rgba(12,45,32,0.68)] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#123C28]"
                  >
                    <span>{PORTFOLIO_DATA.hero.primaryCta}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1" />
                  </a>
                </MagneticButton>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: 0.44, ease: MOTION_EASE.editorial }}
              >
                <MagneticButton strength={4}>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="group inline-flex items-center gap-2.5 bg-[#FDF9F2]/75 hover:bg-[#FDF9F2] text-[#123C28] border border-[#123C28]/55 hover:border-[#123C28] text-[0.9375rem] font-medium px-6 py-3.5 rounded-full transition-all duration-250 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#123C28]"
                  >
                    <Download className="w-4 h-4 transition-transform duration-250 group-hover:translate-y-0.5" />
                    <span>{PORTFOLIO_DATA.hero.secondaryCta}</span>
                  </button>
                </MagneticButton>
              </motion.div>
            </div>
          </div>

          {/* RIGHT ILLUSTRATED WORKSPACE COLUMN — Clip-Path Reveal + Subtle Cursor Parallax */}
          <div className="lg:col-span-7 xl:col-span-7 relative flex items-end justify-center lg:justify-end">
            <motion.div
              initial={{
                clipPath: "inset(0% 0% 0% 8%)",
                opacity: 0.25,
                scale: 1.02,
              }}
              animate={{
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                scale: 1,
              }}
              transition={{ duration: 0.65, delay: 0.1, ease: MOTION_EASE.editorial }}
              style={{ x, y }}
              className="relative w-full max-w-[820px] aspect-[3/2] rounded-2xl lg:rounded-none overflow-hidden lg:-mr-6 xl:-mr-10 will-change-transform"
            >
              <img
                src="/images/hero-workspace.jpg"
                alt="Editorial illustration of Richa Kumari working at a sunlit desk with a laptop showing a data analytics dashboard, Machine Learning and Python books, an RK. coffee mug, and indoor plants"
                className="w-full h-full object-cover object-right select-none"
              />

              {/* Subtle floating live indicator layered delicately over the desk corner (desktop only) */}
              <motion.div
                aria-hidden="true"
                style={{ x: chipX, y: chipY }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 1.15, ease: MOTION_EASE.editorial }}
                className="hidden lg:flex items-center gap-2 absolute top-6 left-16 px-3 py-1.5 rounded-full bg-[#FDF9F2]/88 backdrop-blur-xs border border-[#E2DACB] shadow-[0_8px_22px_-12px_rgba(12,45,32,0.3)] pointer-events-none"
              >
                <span className="w-2 h-2 rounded-full bg-[#5D8D42] animate-pulse" />
                <span className="text-[0.72rem] font-semibold tracking-wide text-[#123C28]">
                  B.Tech • 2025–2029
                </span>
              </motion.div>

              {/* Bottom soft feather into stats section */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-10 sm:h-14 bg-gradient-to-t from-[#F8F1E7] via-[#F8F1E7]/45 to-transparent"
              />
              {/* Left feather only on desktop where text sits beside it */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#F8F1E7] via-[#F8F1E7]/65 to-transparent"
              />
              {/* Gentle top feather on desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#F8F1E7]/70 to-transparent"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
