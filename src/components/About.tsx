"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import Education from "./Education";
import { ImageReveal, MOTION_EASE, ParallaxElement } from "./motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-10 sm:py-14 lg:py-16 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-9 items-center">
          {/* LEFT AREA — Clip-path image reveal + restrained scroll parallax */}
          <div className="md:col-span-5 lg:col-span-3">
            <ImageReveal className="relative overflow-hidden rounded-tl-[72px] rounded-br-[42px] rounded-tr-2xl rounded-bl-2xl border border-[#E2DACB] bg-[#F1EBDD] shadow-[0_14px_34px_-22px_rgba(12,45,32,0.3)] aspect-[4/3] lg:aspect-[5/4]">
              <ParallaxElement offset={14} className="w-full h-full">
                <img
                  src="/images/about-plant.jpg"
                  alt="Indoor green plant leaves illuminated by warm natural window light against a cream wall"
                  className="w-full h-[112%] -mt-[6%] object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </ParallaxElement>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0C2D20]/10 via-transparent to-[#FFF7E6]/10"
              />
            </ImageReveal>
          </div>

          {/* CENTER AREA — About Me Editorial Text Stagger */}
          <div className="md:col-span-7 lg:col-span-4 lg:px-1">
            <div className="flex items-center gap-4 mb-4">
              <motion.h2
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, ease: MOTION_EASE.editorial }}
                className="font-serif text-[clamp(1.75rem,2.4vw,2.15rem)] font-bold text-[#171B16] tracking-[-0.015em] shrink-0"
              >
                {PORTFOLIO_DATA.about.heading}
              </motion.h2>
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: 0.14, ease: MOTION_EASE.editorial }}
                className="h-[1px] w-14 bg-[#171B16]/30 origin-left"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.58, delay: 0.12, ease: MOTION_EASE.editorial }}
              className="text-[0.96rem] sm:text-[0.98rem] leading-[1.72] text-[#353831]"
            >
              {PORTFOLIO_DATA.about.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.48, delay: 0.24, ease: MOTION_EASE.editorial }}
              className="mt-5 inline-flex items-center gap-2 text-[0.92rem] font-semibold text-[#171B16]"
            >
              <motion.span
                initial={{ scale: 0.6, y: -5 }}
                whileInView={{ scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 18,
                  delay: 0.34,
                }}
                className="inline-flex"
              >
                <MapPin className="w-4.5 h-4.5 text-[#123C28] shrink-0" />
              </motion.span>
              <span>{PORTFOLIO_DATA.about.location}</span>
            </motion.div>
          </div>

          {/* RIGHT AREA — Education Card */}
          <div className="md:col-span-12 lg:col-span-5">
            <Education />
          </div>
        </div>
      </div>
    </section>
  );
}
