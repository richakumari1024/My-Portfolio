"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  AnimatedUnderline,
  MOTION_EASE,
  MagneticButton,
  usePointerParallax,
} from "./motion";

interface ContactCTAProps {
  onOpenContact: () => void;
}

export default function ContactCTA({ onOpenContact }: ContactCTAProps) {
  const { contactCta } = PORTFOLIO_DATA;
  const { x, y, handleMouseMove, handleMouseLeave } = usePointerParallax(10);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="pt-8 sm:pt-10 pb-10 sm:pb-12 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, ease: MOTION_EASE.editorial }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative overflow-hidden rounded-[26px] bg-[#0C2D20] border border-[#1B4A34] min-h-[210px] sm:min-h-[236px] shadow-[0_24px_54px_-28px_rgba(12,45,32,0.75)] flex items-center"
        >
          {/* Subtle pointer-responsive atmospheric plant + desk background */}
          <motion.img
            src="/images/contact-banner-bg.jpg"
            alt=""
            aria-hidden="true"
            style={{ x, y, scale: 1.04 }}
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-[center_84%] opacity-95 will-change-transform"
          />

          {/* Scrim to ensure crisp high-contrast text legibility while showcasing leaves & desk */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0C2D20]/45 via-[#0C2D20]/58 to-[#0C2D20]/22"
          />

          <div className="relative z-10 w-full px-7 sm:px-12 lg:px-20 py-11 sm:py-13 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
            {/* Line-by-line Headline Reveal */}
            <div className="lg:col-span-6 lg:pl-6">
              <motion.h2
                id="contact-heading"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.12 } },
                }}
                className="font-serif text-[clamp(2rem,3.5vw,3.1rem)] font-bold leading-[1.08] text-[#FDF9F2] tracking-[-0.015em]"
              >
                <span className="block overflow-hidden pb-0.5">
                  <motion.span
                    variants={{
                      hidden: { y: 28, opacity: 0 },
                      visible: {
                        y: 0,
                        opacity: 1,
                        transition: { duration: 0.55, ease: MOTION_EASE.editorial },
                      },
                    }}
                    className="block"
                  >
                    {contactCta.headlineLead}
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-1.5 mt-0.5">
                  <motion.span
                    variants={{
                      hidden: { y: 28, opacity: 0 },
                      visible: {
                        y: 0,
                        opacity: 1,
                        transition: { duration: 0.58, ease: MOTION_EASE.editorial },
                      },
                    }}
                    className="block"
                  >
                    {contactCta.headlineSub}{" "}
                    <span className="relative inline-block italic font-bold text-[#C5E96B]">
                      {contactCta.headlineAccent}
                      <AnimatedUnderline
                        delay={0.35}
                        duration={0.72}
                        strokeWidth={3.8}
                        d="M3 9C56 3.5 154 2.5 217 7.5"
                        className="absolute -bottom-1 left-0 w-full h-[8px] text-[#C5E96B]/90"
                      />
                    </span>
                  </motion.span>
                </span>
              </motion.h2>
            </div>

            {/* Progressive vertical divider + copy + magnetic CTA */}
            <div className="relative lg:col-span-6 lg:pl-10 flex flex-col items-start lg:pr-12">
              <motion.span
                aria-hidden="true"
                initial={{ scaleY: 0, opacity: 0 }}
                whileInView={{ scaleY: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.58, delay: 0.22, ease: MOTION_EASE.editorial }}
                className="hidden lg:block absolute left-0 top-1 bottom-1 w-[1px] bg-[#FDF9F2]/24 origin-top"
              />

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: 0.34, ease: MOTION_EASE.editorial }}
                className="text-[0.98rem] sm:text-[1.05rem] leading-[1.6] text-[#EEF3EB]/92 max-w-[34ch]"
              >
                {contactCta.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, delay: 0.46, ease: MOTION_EASE.editorial }}
                className="mt-5"
              >
                <MagneticButton strength={5}>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="group inline-flex items-center gap-2.5 bg-[#FDF9F2] hover:bg-[#C5E96B] text-[#0C2D20] text-[0.9375rem] font-semibold px-6.5 py-3 rounded-full transition-all duration-250 shadow-[0_10px_24px_-12px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C2D20] focus-visible:ring-[#C5E96B]"
                  >
                    <span>{contactCta.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1" />
                  </button>
                </MagneticButton>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
