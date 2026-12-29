"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/** Global motion design tokens for RK. portfolio */
export const MOTION_EASE = {
  editorial: [0.22, 1, 0.36, 1] as const,
  gentle: [0.25, 0.1, 0.25, 1] as const,
  snappy: [0.16, 1, 0.3, 1] as const,
};

export const MOTION_DURATION = {
  micro: 0.2,
  hover: 0.28,
  reveal: 0.58,
  complex: 0.85,
  ambient: 6.5,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.1,
} as const;

/** Detects desktop fine pointer (mouse/trackpad) and reduced-motion preference */
export function useCanHoverParallax() {
  const prefersReduced = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") {
      setCanHover(false);
      return;
    }
    const mq = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [prefersReduced]);

  return canHover && !prefersReduced;
}

/** Shared smooth spring pointer parallax hook */
export function usePointerParallax(strength = 10) {
  const canParallax = useCanHoverParallax();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canParallax) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * strength);
    rawY.set(ny * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return { x, y, canParallax, handleMouseMove, handleMouseLeave };
}

/** Editorial content reveal with configurable direction */
export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  distance = 18,
  duration = MOTION_DURATION.reveal,
  amount = 0.22,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  duration?: number;
  amount?: number;
}) {
  const offset =
    direction === "up"
      ? { y: distance, x: 0 }
      : direction === "down"
      ? { y: -distance, x: 0 }
      : direction === "left"
      ? { x: distance, y: 0 }
      : direction === "right"
      ? { x: -distance, y: 0 }
      : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: MOTION_EASE.editorial }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Stagger orchestration container */
export function StaggerContainer({
  children,
  className = "",
  stagger = 0.06,
  delay = 0,
  amount = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  amount?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Child item for StaggerContainer */
export function StaggerItem({
  children,
  className = "",
  y = 14,
  scale = 1,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  scale?: number;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y, scale },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.48, ease: MOTION_EASE.editorial },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Subtle magnetic interaction wrapper for primary CTAs (desktop fine pointer only) */
export function MagneticButton({
  children,
  className = "",
  strength = 6,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const canHover = useCanHoverParallax();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canHover) return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    rawX.set(dx * strength);
    rawY.set(dy * strength);
  };

  const onLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileTap={{ scale: 0.97 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/** Numeric count-up that fires once on viewport entry and honors reduced motion */
export function CountUp({
  target,
  suffix = "",
  duration = 950,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(prefersReduced ? target : 0);
  const hasRunRef = useRef(false);

  useEffect(() => {
    if (!inView || hasRunRef.current) return;
    hasRunRef.current = true;

    if (prefersReduced) {
      setCount(target);
      return;
    }

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, duration, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

/** Editorial clip-path image reveal with optional scroll-linked depth */
export function ImageReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "right";
}) {
  const initialClip =
    direction === "right"
      ? "inset(0% 100% 0% 0%)"
      : "inset(14% 0% 0% 0%)";

  return (
    <motion.div
      initial={{ clipPath: initialClip, opacity: 0.35, scale: 1.03 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.85, delay, ease: MOTION_EASE.editorial }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Subtle scroll-linked parallax wrapper (disabled under reduced motion) */
export function ParallaxElement({
  children,
  className = "",
  offset = 22,
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [offset, -offset]
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="w-full h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/** Hand-drawn SVG lime accent underline */
export function AnimatedUnderline({
  className = "",
  delay = 0.3,
  duration = 0.72,
  immediate = false,
  strokeWidth = 5,
  d = "M3 10.5C48 4.5 142 3.2 217 8.5",
}: {
  className?: string;
  delay?: number;
  duration?: number;
  immediate?: boolean;
  strokeWidth?: number;
  d?: string;
}) {
  const pathProps = immediate
    ? {
        initial: { pathLength: 0, opacity: 0 },
        animate: { pathLength: 1, opacity: 1 },
        transition: { duration, delay, ease: MOTION_EASE.editorial },
      }
    : {
        initial: { pathLength: 0, opacity: 0 },
        whileInView: { pathLength: 1, opacity: 1 },
        viewport: { once: true, amount: 0.4 },
        transition: { duration, delay, ease: MOTION_EASE.editorial },
      };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 14"
      className={`pointer-events-none ${className}`}
      preserveAspectRatio="none"
    >
      <motion.path
        d={d}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        fill="none"
        {...pathProps}
      />
    </svg>
  );
}
