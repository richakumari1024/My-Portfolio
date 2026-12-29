"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Printer,
  X,
} from "lucide-react";
import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio";
import {
  ColdChainVisual,
  FraudGraphVisual,
  HospitalDashboardVisual,
} from "./ProjectVisuals";

function ModalShell({
  open,
  onClose,
  title,
  children,
  maxWidth = "max-w-2xl",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidth?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0C2D20]/50 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className={`relative z-10 w-full ${maxWidth} max-h-[88vh] overflow-y-auto bg-[#FDF9F2] border border-[#E2DACB] rounded-[24px] shadow-[0_28px_70px_-24px_rgba(12,45,32,0.5)]`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="sticky top-4 float-right mr-4 mt-4 z-20 w-9 h-9 rounded-full bg-[#F8F1E7] hover:bg-[#123C28] text-[#171B16] hover:text-[#FDF9F2] border border-[#E2DACB] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4.5 h-4.5" />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  return (
    <ModalShell
      open={Boolean(project)}
      onClose={onClose}
      title={project?.title ?? "Project details"}
      maxWidth="max-w-3xl"
    >
      {project && (
        <div className="p-6 sm:p-8 clear-none">
          <div className="pr-10">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EEF1E8] text-[#123C28] text-[0.72rem] font-bold tracking-[0.1em] uppercase mb-3">
              {project.featured ? "Featured Project" : "Project Case Study"}
            </span>
            <h3 className="font-serif text-[1.6rem] sm:text-[2rem] font-bold leading-[1.18] text-[#171B16]">
              {project.title}
            </h3>
          </div>

          {/* Visual Preview */}
          <div className="mt-5 rounded-2xl overflow-hidden border border-[#E2DACB] bg-gradient-to-br from-[#0C2D20] to-[#123C28] min-h-[210px] flex items-center justify-center p-4">
            {project.visualType === "hospital" ? (
              <div className="w-full max-w-[420px]">
                <HospitalDashboardVisual animateImmediately />
              </div>
            ) : project.visualType === "fraud" ? (
              <div className="w-44 h-44 rounded-2xl overflow-hidden border border-[#5D8D42]/40">
                <FraudGraphVisual />
              </div>
            ) : (
              <div className="w-44 h-44 rounded-2xl overflow-hidden border border-[#5D8D42]/40">
                <ColdChainVisual />
              </div>
            )}
          </div>

          <p className="mt-5 text-[0.96rem] leading-[1.68] text-[#363932]">
            {project.overview}
          </p>

          <div className="mt-5">
            <h4 className="text-[0.84rem] font-bold uppercase tracking-[0.08em] text-[#62645B] mb-2.5">
              Core Components
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-[0.92rem] text-[#282B25]"
                >
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#5D8D42] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5">
            <h4 className="text-[0.84rem] font-bold uppercase tracking-[0.08em] text-[#62645B] mb-2.5">
              Technologies
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-[0.8rem] font-medium bg-[#F1EBDD] border border-[#DDD5C4] text-[#171B16]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Real Links or Honest Editable Notice */}
          <div className="mt-6 pt-5 border-t border-[#E2DACB] flex flex-wrap items-center justify-between gap-3">
            {project.liveUrl || project.repoUrl ? (
              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#123C28] hover:bg-[#0C2D20] text-[#FDF9F2] text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#123C28]/40 text-[#123C28] hover:bg-[#EEF1E8] text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            ) : (
              <p className="text-[0.84rem] text-[#62645B] bg-[#F1EBDD] border border-[#E2DACB] rounded-xl px-4 py-2.5">
                {project.placeholderNotice}
              </p>
            )}
          </div>
        </div>
      )}
    </ModalShell>
  );
}

export function ContactModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { brand, social } = PORTFOLIO_DATA;

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Get in Touch"
      maxWidth="max-w-lg"
    >
      <div className="p-6 sm:p-8">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EEF1E8] text-[#123C28] text-[0.72rem] font-bold tracking-[0.1em] uppercase mb-3">
          Collaborate
        </span>
        <h3 className="font-serif text-[1.85rem] font-bold text-[#171B16] leading-tight">
          Get in Touch
        </h3>
        <p className="mt-2.5 text-[0.94rem] leading-[1.62] text-[#4C4F46]">
          Have an idea, opportunity, or a problem to solve? I&apos;d love to
          collaborate.
        </p>

        <div className="mt-4 inline-flex items-center gap-2 text-[0.88rem] font-medium text-[#123C28]">
          <MapPin className="w-4 h-4" />
          <span>{brand.location}</span>
        </div>

        <div className="mt-6 space-y-3">
          {[
            {
              icon: <Mail className="w-4.5 h-4.5" />,
              label: "Email",
              value: social.email.address || social.email.placeholderLabel,
              href: social.email.address ? `mailto:${social.email.address}` : "",
            },
            {
              icon: <Linkedin className="w-4.5 h-4.5" />,
              label: "LinkedIn",
              value: social.linkedin.url || social.linkedin.placeholderLabel,
              href: social.linkedin.url,
            },
            {
              icon: <Github className="w-4.5 h-4.5" />,
              label: "GitHub",
              value: social.github.url || social.github.placeholderLabel,
              href: social.github.url,
            },
          ].map((item) =>
            item.href ? (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F8F1E7] hover:bg-[#EEF1E8] border border-[#E2DACB] hover:border-[#5D8D42]/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FDF9F2] border border-[#E2DACB] flex items-center justify-center text-[#123C28] shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-[0.82rem] font-semibold text-[#171B16]">
                    {item.label}
                  </div>
                  <div className="text-[0.84rem] text-[#62645B] truncate">
                    {item.value}
                  </div>
                </div>
              </a>
            ) : (
              <div
                key={item.label}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F1EBDD]/75 border border-[#E2DACB]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FDF9F2] border border-[#E2DACB] flex items-center justify-center text-[#123C28] shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-[0.82rem] font-semibold text-[#171B16]">
                    {item.label}
                  </div>
                  <div className="text-[0.82rem] text-[#62645B]">
                    {item.value}
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </ModalShell>
  );
}

export function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { brand, about, education, skills, projects, achievements, coursework } =
    PORTFOLIO_DATA;

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Resume Preview"
      maxWidth="max-w-3xl"
    >
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 pr-10 pb-5 border-b border-[#E2DACB]">
          <div>
            <div className="inline-flex items-center gap-2 text-[#123C28] text-[0.76rem] font-bold uppercase tracking-[0.12em] mb-1.5">
              <FileText className="w-4 h-4" />
              <span>Resume Preview</span>
            </div>
            <h3 className="font-serif text-[1.9rem] font-bold text-[#171B16] leading-tight">
              {brand.fullName}
            </h3>
            <p className="text-[0.9rem] text-[#62645B] mt-0.5">
              {brand.positioning} • {brand.location}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={brand.resumePath}
              download="Richa_Kumari_Resume.pdf"
              className="inline-flex items-center gap-2 bg-[#123C28] hover:bg-[#0C2D20] text-[#FDF9F2] text-[0.86rem] font-medium px-4.5 py-2.5 rounded-full transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 border border-[#123C28]/40 text-[#123C28] hover:bg-[#EEF1E8] text-[0.86rem] font-medium px-4 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Editable placeholder notice */}
        <p className="mt-4 text-[0.82rem] text-[#5B5D54] bg-[#EEF1E8] border border-[#DDE2D5] rounded-xl px-4 py-2.5">
          Placeholder certification and contact fields are preserved until
          verified information is provided in <code>src/data/portfolio.ts</code>.
        </p>

        {/* Resume Content Body */}
        <div className="mt-6 space-y-5 text-[0.9rem] text-[#282B25]">
          <div>
            <h4 className="font-serif text-[1.1rem] font-bold text-[#123C28] mb-1">
              Summary
            </h4>
            <p className="leading-relaxed">{about.description}</p>
          </div>

          <div>
            <h4 className="font-serif text-[1.1rem] font-bold text-[#123C28] mb-1">
              Education
            </h4>
            <p className="font-semibold text-[#171B16]">{education.degree}</p>
            <p>
              {education.institution} | {education.university}
            </p>
            <p className="text-[#62645B] text-[0.86rem]">
              {education.startYear} – {education.expectedYear} • CGPA:{" "}
              {education.cgpa}
            </p>
            <p className="text-[0.86rem] mt-1">
              <strong>Relevant Coursework:</strong> {coursework.items.join(", ")}
            </p>
          </div>

          <div>
            <h4 className="font-serif text-[1.1rem] font-bold text-[#123C28] mb-1.5">
              Technical Skills
            </h4>
            <ul className="space-y-1 text-[0.88rem]">
              {skills.categories.map((cat) => (
                <li key={cat.id}>
                  <strong className="text-[#171B16]">{cat.title}:</strong>{" "}
                  {cat.skills.join(", ")}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-[1.1rem] font-bold text-[#123C28] mb-1.5">
              Projects
            </h4>
            <div className="space-y-2.5">
              {projects.items.map((proj) => (
                <div key={proj.id}>
                  <div className="font-semibold text-[#171B16]">
                    {proj.title}
                  </div>
                  <p className="text-[0.86rem] leading-snug">
                    {proj.description}
                  </p>
                  <p className="text-[0.8rem] text-[#62645B]">
                    Tech: {proj.technologies.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-[1.1rem] font-bold text-[#123C28] mb-1.5">
              Experience &amp; Achievements
            </h4>
            <ul className="space-y-1 text-[0.88rem]">
              {achievements.items.map((item) => (
                <li key={item.id}>
                  <strong className="text-[#171B16]">{item.title}</strong> —{" "}
                  {item.subtitle}
                  {item.meta ? ` (${item.meta})` : ""}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}
