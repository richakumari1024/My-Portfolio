"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio";
import {
  ColdChainVisual,
  FraudGraphVisual,
  HospitalDashboardVisual,
} from "./ProjectVisuals";
import { MOTION_EASE, StaggerContainer, StaggerItem } from "./motion";

interface FeaturedProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function FeaturedProjects({
  onSelectProject,
}: FeaturedProjectsProps) {
  const { projects } = PORTFOLIO_DATA;
  const featured = projects.items.find((p) => p.featured) ?? projects.items[0];
  const supporting = projects.items.filter((p) => p.id !== featured.id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-10 sm:py-14 lg:py-16 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Section Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
          <div className="flex items-center gap-4">
            <motion.h2
              id="projects-heading"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, ease: MOTION_EASE.editorial }}
              className="font-serif text-[clamp(1.75rem,2.4vw,2.15rem)] font-bold text-[#171B16] tracking-[-0.015em] shrink-0"
            >
              {projects.heading}
            </motion.h2>
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.14, ease: MOTION_EASE.editorial }}
              className="h-[1px] w-14 bg-[#171B16]/30 origin-left"
            />
          </div>

          <button
            type="button"
            onClick={() => onSelectProject(featured)}
            className="group inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-[#171B16] hover:text-[#123C28] transition-colors cursor-pointer"
          >
            <span>{projects.viewAllLabel}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Asymmetric Editorial Grid (~58% Left / ~42% Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.36fr_1fr] gap-5 items-stretch">
          {/* LEFT — Featured Large Project */}
          <motion.article
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.72, ease: MOTION_EASE.editorial }}
            onMouseEnter={() => setHoveredId(featured.id)}
            onMouseLeave={() => setHoveredId(null)}
            onFocus={() => setHoveredId(featured.id)}
            onBlur={() => setHoveredId(null)}
            onClick={() => onSelectProject(featured)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectProject(featured);
              }
            }}
            aria-label={`View details for ${featured.title}`}
            className="group relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0B2A1D] via-[#123C28] to-[#0A2217] border border-[#1E4F37] p-6 sm:p-8 lg:p-9 flex flex-col md:flex-row gap-6 md:gap-4 items-center justify-between shadow-[0_22px_50px_-28px_rgba(12,45,32,0.72)] cursor-pointer transition-all duration-300 hover:border-[#5D8D42]/80 hover:shadow-[0_28px_60px_-26px_rgba(12,45,32,0.82)] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#123C28]"
          >
            {/* Subtle radial highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#5D8D42]/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-75"
            />

            {/* Text Column */}
            <div className="relative z-10 w-full md:w-[49%] flex flex-col items-start h-full justify-center">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#C5E96B] text-[#0C2D20] text-[0.68rem] font-extrabold tracking-[0.12em] uppercase mb-4">
                Featured
              </span>

              <h3 className="font-serif text-[clamp(1.45rem,2.3vw,1.9rem)] font-bold leading-[1.18] text-[#FDF9F2] tracking-[-0.01em] transition-transform duration-300 group-hover:translate-x-1">
                {featured.title}
              </h3>

              <p className="mt-3 text-[0.92rem] leading-[1.6] text-[#D8E2D4]/90 max-w-[34ch]">
                {featured.description}
              </p>

              {/* Staggered Tech Tags */}
              <StaggerContainer
                stagger={0.045}
                delay={0.18}
                className="mt-5 flex flex-wrap gap-2"
              >
                {featured.technologies.map((tech) => (
                  <StaggerItem key={tech} y={8}>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[0.74rem] font-medium text-[#ECF2E8] bg-[#1D4E35]/80 border border-[#5D8D42]/45">
                      {tech}
                    </span>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              {/* CTA */}
              <div className="mt-6">
                <span className="inline-flex items-center gap-2 bg-[#FDF9F2] group-hover:bg-[#C5E96B] text-[#0C2D20] text-[0.875rem] font-semibold px-5 py-2.5 rounded-full transition-all duration-250 shadow-md group-hover:-translate-y-0.5">
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1" />
                </span>
              </div>
            </div>

            {/* Interactive Dashboard Visual Preview */}
            <div className="relative z-10 w-full md:w-[51%] flex items-center justify-center">
              <HospitalDashboardVisual hovered={hoveredId === featured.id} />
            </div>
          </motion.article>

          {/* RIGHT — Two Vertically Stacked Supporting Projects */}
          <div className="flex flex-col gap-5">
            {supporting.map((project, idx) => {
              const isHovered = hoveredId === project.id;
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, x: 20, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{
                    duration: 0.62,
                    delay: 0.14 + idx * 0.12,
                    ease: MOTION_EASE.editorial,
                  }}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(project.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  aria-label={`View details for ${project.title}`}
                  className="group relative flex-1 bg-[#FDF9F2] hover:bg-[#FFFDF8] border border-[#E2DACB] hover:border-[#5D8D42]/60 rounded-[22px] p-4.5 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-5 items-start sm:items-center shadow-[0_12px_30px_-24px_rgba(12,45,32,0.3)] hover:shadow-[0_20px_40px_-22px_rgba(12,45,32,0.36)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#123C28]"
                >
                  {/* Interactive Visual Thumbnail */}
                  <div className="shrink-0 w-full sm:w-[132px] md:w-[138px] h-[140px] sm:h-[132px] rounded-2xl overflow-hidden border border-[#123C28]/15 shadow-sm">
                    {project.visualType === "fraud" ? (
                      <FraudGraphVisual hovered={isHovered} />
                    ) : (
                      <ColdChainVisual hovered={isHovered} />
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 pr-8">
                    <h3 className="font-serif text-[1.18rem] sm:text-[1.24rem] font-bold leading-[1.25] text-[#171B16] group-hover:text-[#123C28] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-[0.87rem] leading-[1.55] text-[#4E5148]">
                      {project.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.73rem] font-medium text-[#171B16] bg-[#F1EBDD] border border-[#DED6C6] group-hover:border-[#5D8D42]/40 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Top-right Arrow Action Button */}
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-lg border border-[#DDD5C4] bg-[#F8F1E7] group-hover:bg-[#123C28] group-hover:border-[#123C28] text-[#171B16] group-hover:text-[#FDF9F2] flex items-center justify-center transition-all duration-250"
                  >
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
