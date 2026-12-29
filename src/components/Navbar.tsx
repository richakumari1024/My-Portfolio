"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { MOTION_EASE, MagneticButton } from "./motion";

interface NavbarProps {
  activeSection: string;
  onOpenResume: () => void;
}

export function BrandLogo({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span
      className={`font-serif font-bold tracking-tight text-[#123C28] inline-flex items-baseline select-none ${
        size === "lg" ? "text-[2rem] leading-none" : "text-[1.75rem] leading-none"
      }`}
    >
      {PORTFOLIO_DATA.brand.monogram}
      <span className="text-[#5D8D42]">.</span>
    </span>
  );
}

export default function Navbar({ activeSection, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (target) {
      const yOffset = -84;
      const y = target.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 1, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: MOTION_EASE.editorial }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#F8F1E7]/94 backdrop-blur-md border-b border-[#E2DACB]/90 shadow-[0_8px_30px_-18px_rgba(12,45,32,0.25)] py-3.5"
            : "bg-[#F8F1E7]/78 backdrop-blur-xs border-b border-transparent py-5"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <motion.a
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            aria-label="Richa Kumari Home"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#123C28] rounded-sm"
          >
            <BrandLogo />
          </motion.a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9"
          >
            {PORTFOLIO_DATA.navLinks.map((link, idx) => {
              const isActive = activeSection === link.id;
              return (
                <motion.a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  initial={{ opacity: 1, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.26,
                    delay: idx * 0.03,
                    ease: MOTION_EASE.editorial,
                  }}
                  className={`group relative py-1.5 text-[0.9375rem] font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#123C28] rounded-xs ${
                    isActive
                      ? "text-[#123C28]"
                      : "text-[#171B16]/80 hover:text-[#123C28]"
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 440, damping: 34 }}
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#123C28] rounded-full"
                    />
                  ) : (
                    <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#5D8D42]/65 rounded-full origin-left scale-x-0 transition-transform duration-250 group-hover:scale-x-100" />
                  )}
                </motion.a>
              );
            })}
          </nav>

          {/* Right Resume Button + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <MagneticButton strength={4} className="hidden sm:inline-block">
              <button
                type="button"
                onClick={onOpenResume}
                className="group inline-flex items-center gap-1.5 bg-[#123C28] hover:bg-[#0C2D20] text-[#FDF9F2] text-[0.875rem] font-medium px-5 py-2.5 rounded-full transition-all duration-200 shadow-[0_4px_14px_-6px_rgba(12,45,32,0.5)] hover:shadow-[0_8px_20px_-6px_rgba(12,45,32,0.58)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#123C28]"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E2DACB] bg-[#FDF9F2] text-[#123C28] hover:bg-[#F1EBDD] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-[#0C2D20]/35 backdrop-blur-xs md:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              aria-label="Mobile Navigation"
              className="fixed top-0 right-0 bottom-0 z-50 w-[min(320px,86vw)] bg-[#FDF9F2] border-l border-[#E2DACB] shadow-2xl p-6 flex flex-col md:hidden"
            >
              <div className="flex items-center justify-between pb-6 border-b border-[#E2DACB]">
                <BrandLogo />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E2DACB] bg-[#F8F1E7] text-[#123C28]"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              <nav className="flex flex-col gap-1.5 mt-6 flex-1">
                {PORTFOLIO_DATA.navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        isActive
                          ? "bg-[#EEF1E8] text-[#123C28]"
                          : "text-[#171B16]/85 hover:bg-[#F1EBDD]"
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>

              <div className="pt-5 border-t border-[#E2DACB]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#123C28] hover:bg-[#0C2D20] text-[#FDF9F2] text-sm font-medium px-5 py-3.5 rounded-full transition-colors cursor-pointer"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <p className="text-xs text-[#62645B] text-center mt-4">
                  {PORTFOLIO_DATA.brand.location}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
