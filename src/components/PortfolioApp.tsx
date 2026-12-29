"use client";

import React, { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import type { ProjectItem } from "@/data/portfolio";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Stats from "./Stats";
import About from "./About";
import Skills from "./Skills";
import FeaturedProjects from "./FeaturedProjects";
import Achievements from "./Achievements";
import ContactCTA from "./ContactCTA";
import Footer from "./Footer";
import { ContactModal, ProjectDetailModal, ResumeModal } from "./Modals";

const SECTION_IDS = ["home", "about", "projects", "experience", "contact"];

export default function PortfolioApp() {
  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const ratios: Record<string, number> = {};

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            ratios[id] = entry.isIntersecting ? entry.intersectionRatio : 0;
          });
          // Pick section with highest visible ratio, falling back to scroll position
          const best = SECTION_IDS.reduce(
            (acc, cur) =>
              (ratios[cur] ?? 0) > (ratios[acc] ?? 0) ? cur : acc,
            "home"
          );
          if ((ratios[best] ?? 0) > 0) {
            setActiveSection(best);
          }
        },
        {
          rootMargin: "-20% 0px -45% 0px",
          threshold: [0, 0.15, 0.3, 0.5, 0.75],
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    const onScroll = () => {
      if (window.scrollY < 160) {
        setActiveSection("home");
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        setActiveSection("contact");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observers.forEach((obs) => obs.disconnect());
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F1E7] text-[#171B16] paper-grain flex flex-col">
        <Navbar
          activeSection={activeSection}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main className="flex-1">
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <Stats />
          <About />
          <Skills />
          <FeaturedProjects onSelectProject={setSelectedProject} />
          <Achievements />
          <ContactCTA onOpenContact={() => setContactOpen(true)} />
        </main>

        <Footer onOpenContact={() => setContactOpen(true)} />

        {/* Interactive Modals */}
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <ContactModal
          open={contactOpen}
          onClose={() => setContactOpen(false)}
        />
        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
