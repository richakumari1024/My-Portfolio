"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { BrandLogo } from "./Navbar";
import { MOTION_EASE } from "./motion";

interface FooterProps {
  onOpenContact: () => void;
}

export default function Footer({ onOpenContact }: FooterProps) {
  const { brand, navLinks, social } = PORTFOLIO_DATA;

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  return (
    <motion.footer
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.58, ease: MOTION_EASE.editorial }}
      className="border-t border-[#E2DACB] bg-[#F8F1E7] py-9 sm:py-10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-center">
          {/* LEFT — Brand & Positioning */}
          <div className="md:col-span-5 flex items-center gap-4 sm:gap-5">
            <motion.a
              href="#home"
              onClick={(e) => handleAnchor(e, "#home")}
              aria-label="Back to top"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className="shrink-0"
            >
              <BrandLogo size="lg" />
            </motion.a>
            <div className="pl-4 sm:pl-5 border-l border-[#D8CEBC]">
              <div className="font-semibold text-[1.02rem] text-[#171B16] leading-snug">
                {brand.fullName}
              </div>
              <div className="text-[0.83rem] sm:text-[0.85rem] text-[#62645B] mt-0.5 leading-snug">
                {brand.positioning}
              </div>
            </div>
          </div>

          {/* CENTER — Quick Links with animated hover underline */}
          <div className="md:col-span-5 md:border-l md:border-[#D8CEBC] md:pl-8">
            <div className="text-[0.85rem] font-semibold text-[#171B16] mb-2">
              Quick Links
            </div>
            <nav
              aria-label="Footer Quick Links"
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleAnchor(e, link.href)}
                  className="group relative text-[0.87rem] text-[#3E4139] hover:text-[#123C28] font-medium transition-colors py-0.5"
                >
                  {link.label}
                  <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#5D8D42] rounded-full origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100" />
                </a>
              ))}
            </nav>
          </div>

          {/* RIGHT — Social Links with refined hover lift */}
          <div className="md:col-span-2 md:border-l md:border-[#D8CEBC] md:pl-6 flex items-center md:justify-end gap-3">
            {social.linkedin.url ? (
              <motion.a
                whileHover={{ y: -2.5 }}
                whileTap={{ scale: 0.95 }}
                href={social.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl border border-[#C9C1B1] bg-[#FDF9F2] hover:bg-[#123C28] hover:border-[#123C28] text-[#171B16] hover:text-[#FDF9F2] flex items-center justify-center transition-colors duration-200"
              >
                <Linkedin className="w-4.5 h-4.5" />
              </motion.a>
            ) : (
              <motion.button
                whileHover={{ y: -2.5 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={onOpenContact}
                aria-label="LinkedIn (placeholder — add URL)"
                title={social.linkedin.placeholderLabel}
                className="w-10 h-10 rounded-xl border border-[#C9C1B1] bg-[#FDF9F2] hover:bg-[#123C28] hover:border-[#123C28] text-[#171B16] hover:text-[#FDF9F2] flex items-center justify-center transition-colors duration-200 cursor-pointer"
              >
                <Linkedin className="w-4.5 h-4.5" />
              </motion.button>
            )}

            {social.github.url ? (
              <motion.a
                whileHover={{ y: -2.5 }}
                whileTap={{ scale: 0.95 }}
                href={social.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-xl border border-[#C9C1B1] bg-[#FDF9F2] hover:bg-[#123C28] hover:border-[#123C28] text-[#171B16] hover:text-[#FDF9F2] flex items-center justify-center transition-colors duration-200"
              >
                <Github className="w-4.5 h-4.5" />
              </motion.a>
            ) : (
              <motion.button
                whileHover={{ y: -2.5 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={onOpenContact}
                aria-label="GitHub (placeholder — add URL)"
                title={social.github.placeholderLabel}
                className="w-10 h-10 rounded-xl border border-[#C9C1B1] bg-[#FDF9F2] hover:bg-[#123C28] hover:border-[#123C28] text-[#171B16] hover:text-[#FDF9F2] flex items-center justify-center transition-colors duration-200 cursor-pointer"
              >
                <Github className="w-4.5 h-4.5" />
              </motion.button>
            )}

            {social.email.address ? (
              <motion.a
                whileHover={{ y: -2.5 }}
                whileTap={{ scale: 0.95 }}
                href={`mailto:${social.email.address}`}
                aria-label="Email"
                className="w-10 h-10 rounded-xl border border-[#C9C1B1] bg-[#FDF9F2] hover:bg-[#123C28] hover:border-[#123C28] text-[#171B16] hover:text-[#FDF9F2] flex items-center justify-center transition-colors duration-200"
              >
                <Mail className="w-4.5 h-4.5" />
              </motion.a>
            ) : (
              <motion.button
                whileHover={{ y: -2.5 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={onOpenContact}
                aria-label="Email (open contact dialog)"
                title={social.email.placeholderLabel}
                className="group w-10 h-10 rounded-xl border border-[#C9C1B1] bg-[#FDF9F2] hover:bg-[#123C28] hover:border-[#123C28] text-[#171B16] hover:text-[#FDF9F2] flex items-center justify-center transition-colors duration-200 cursor-pointer"
              >
                <Mail className="w-4.5 h-4.5 transition-transform duration-200 group-hover:rotate-[-6deg]" />
              </motion.button>
            )}
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-8 pt-5 border-t border-[#E2DACB]/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[0.8rem] text-[#62645B]">
          <p>
            © {new Date().getFullYear()} {brand.fullName}. All rights reserved.
          </p>
          <p>{brand.location}</p>
        </div>
      </div>
    </motion.footer>
  );
}
