"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, BedDouble, MapPin, Truck } from "lucide-react";
import { MOTION_EASE } from "./motion";

/** Crisp, live-rendered Hospital Operations Dashboard preview for Project 01 */
export function HospitalDashboardVisual({
  animateImmediately = false,
  hovered = false,
}: {
  animateImmediately?: boolean;
  hovered?: boolean;
}) {
  const baseBars = [34, 48, 42, 62, 76, 68, 92];
  const hoverBars = [42, 56, 50, 74, 86, 78, 98];

  return (
    <div className="relative w-full h-full flex items-center justify-center px-2 sm:px-4 py-4">
      {/* Subtle lime ambient glow behind device — brightens slightly on hover */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: hovered ? 1 : 0.65, scale: hovered ? 1.08 : 1 }}
        transition={{ duration: 0.45, ease: MOTION_EASE.editorial }}
        className="absolute inset-x-8 top-10 bottom-6 rounded-full bg-[#C5E96B]/16 blur-2xl pointer-events-none"
      />

      {/* Tilted tablet frame straightens and lifts on card hover */}
      <motion.div
        animate={{
          rotate: hovered ? 0 : -2,
          scale: hovered ? 1.03 : 1,
          y: hovered ? -3 : 0,
        }}
        transition={{ duration: 0.45, ease: MOTION_EASE.editorial }}
        className="relative w-full max-w-[390px] rounded-[20px] border-[2px] border-[#355E44]/85 bg-gradient-to-br from-[#0F3122] via-[#0B261A] to-[#081D14] shadow-[0_26px_54px_-20px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(197,233,107,0.22)] p-4 sm:p-5 will-change-transform"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[#5D8D42]/25 pb-2.5 mb-3.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#C5E96B] shrink-0" />
            <span className="w-2 h-2 rounded-full bg-[#5D8D42]/70 shrink-0" />
            <span className="text-[0.7rem] sm:text-[0.75rem] font-semibold tracking-wide text-[#FDF9F2]/92 ml-1 truncate">
              Hospital Operations Dashboard
            </span>
          </div>
          <motion.span
            animate={{
              borderColor: hovered
                ? "rgba(197,233,107,0.65)"
                : "rgba(197,233,107,0.25)",
            }}
            transition={{ duration: 0.3 }}
            className="text-[0.6rem] font-medium px-2 py-0.5 rounded-full bg-[#1D4E34] text-[#C5E96B] border whitespace-nowrap shrink-0 ml-2"
          >
            Preview UI
          </motion.span>
        </div>

        {/* Middle Row: KPI + Bars */}
        <div className="grid grid-cols-12 gap-3 items-stretch mb-3.5">
          {/* Occupancy readout (illustrative UI state, no fabricated metrics) */}
          <div className="col-span-6 rounded-xl bg-[#123A27]/85 border border-[#5D8D42]/25 p-3 flex flex-col justify-between">
            <div className="flex items-center gap-2 text-[#C5E96B]/90">
              <BedDouble className="w-4 h-4 shrink-0" />
              <span className="text-[0.68rem] font-medium text-[#DDE6D8]/85">
                ER Bed Occupancy
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
              <motion.span
                animate={{ color: hovered ? "#C5E96B" : "#FDF9F2" }}
                transition={{ duration: 0.3 }}
                className="font-sans text-[1.4rem] sm:text-[1.52rem] font-bold leading-none"
              >
                High
              </motion.span>
              <span className="inline-flex items-center gap-1 text-[0.64rem] font-semibold text-[#C5E96B] whitespace-nowrap">
                <motion.span
                  animate={{ scale: hovered ? [1, 1.35, 1] : 1 }}
                  transition={{ duration: 0.6 }}
                  className="w-1.5 h-1.5 rounded-full bg-[#C5E96B]"
                />
                Risk Watch
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[#092016] overflow-hidden">
              <motion.div
                initial={
                  animateImmediately ? { scaleX: 0.82 } : { scaleX: 0 }
                }
                whileInView={
                  animateImmediately ? undefined : { scaleX: hovered ? 0.9 : 0.82 }
                }
                animate={
                  animateImmediately || hovered
                    ? { scaleX: hovered ? 0.9 : 0.82 }
                    : undefined
                }
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, ease: MOTION_EASE.editorial }}
                className="h-full origin-left rounded-full bg-gradient-to-r from-[#5D8D42] to-[#C5E96B]"
              />
            </div>
          </div>

          {/* Turnover Bars — respond smoothly on hover */}
          <div className="col-span-6 rounded-xl bg-[#123A27]/65 border border-[#5D8D42]/22 p-3 flex flex-col justify-between">
            <span className="text-[0.65rem] font-medium text-[#DDE6D8]/80">
              Diversion Index
            </span>
            <div className="flex items-end justify-between gap-1.5 h-[56px] mt-2">
              {baseBars.map((h, i) => (
                <motion.div
                  key={i}
                  initial={animateImmediately ? { scaleY: 1 } : { scaleY: 0 }}
                  whileInView={animateImmediately ? undefined : { scaleY: 1 }}
                  animate={
                    hovered
                      ? { scaleY: hoverBars[i] / h }
                      : animateImmediately
                      ? { scaleY: 1 }
                      : undefined
                  }
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: hovered ? 0.38 : 0.62,
                    delay: hovered ? i * 0.035 : 0.12 + i * 0.05,
                    ease: MOTION_EASE.editorial,
                  }}
                  style={{ height: `${h}%`, transformOrigin: "bottom" }}
                  className={`flex-1 rounded-t-[3px] ${
                    i === baseBars.length - 1
                      ? "bg-[#C5E96B]"
                      : i >= 4
                      ? "bg-[#7BB050]"
                      : "bg-[#3C6F47]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Trend Line Chart */}
        <div className="rounded-xl bg-[#0D2B1D]/90 border border-[#5D8D42]/22 p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[0.65rem] font-medium text-[#DDE6D8]/80">
              Turnover Forecast Trend
            </span>
            <span className="text-[0.62rem] text-[#C5E96B]/90">ML Model</span>
          </div>
          <svg viewBox="0 0 280 56" className="w-full h-[50px] overflow-visible">
            <defs>
              <linearGradient id="hospArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C5E96B" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#123C28" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line
              x1="0"
              y1="14"
              x2="280"
              y2="14"
              stroke="#5D8D42"
              strokeOpacity="0.16"
              strokeDasharray="3 4"
            />
            <line
              x1="0"
              y1="34"
              x2="280"
              y2="34"
              stroke="#5D8D42"
              strokeOpacity="0.16"
              strokeDasharray="3 4"
            />
            <motion.path
              d="M0 44 C32 42, 46 28, 76 30 C106 32, 122 40, 152 26 C182 12, 206 24, 232 18 C252 13, 266 10, 280 12 L280 56 L0 56 Z"
              fill="url(#hospArea)"
              animate={{ opacity: hovered ? 1 : 0.78 }}
              transition={{ duration: 0.35 }}
            />
            <motion.path
              d="M0 44 C32 42, 46 28, 76 30 C106 32, 122 40, 152 26 C182 12, 206 24, 232 18 C252 13, 266 10, 280 12"
              fill="none"
              stroke="#C5E96B"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={
                animateImmediately ? { pathLength: 1 } : { pathLength: 0 }
              }
              whileInView={animateImmediately ? undefined : { pathLength: 1 }}
              animate={hovered ? { pathLength: [0.15, 1] } : undefined}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: hovered ? 0.72 : 1.0,
                ease: MOTION_EASE.editorial,
              }}
            />
            {[
              { cx: 76, cy: 30, r: 3, solid: false },
              { cx: 152, cy: 26, r: 3, solid: false },
              { cx: 232, cy: 18, r: 3.6, solid: true },
            ].map((dot, idx) => (
              <motion.circle
                key={idx}
                cx={dot.cx}
                cy={dot.cy}
                r={dot.r}
                fill={dot.solid ? "#C5E96B" : "#0C2D20"}
                stroke="#C5E96B"
                strokeWidth="1.8"
                animate={{ scale: hovered ? [1, 1.45, 1] : 1 }}
                transition={{ duration: 0.45, delay: idx * 0.12 }}
              />
            ))}
          </svg>
        </div>
      </motion.div>
    </div>
  );
}

/** Crisp graph-based fraud detection thumbnail for Project 02 */
export function FraudGraphVisual({ hovered = false }: { hovered?: boolean }) {
  const nodes = [
    { cx: 56, cy: 20, r: 5.5, color: "#C5E96B" },
    { cx: 24, cy: 38, r: 4.5, color: "#7BB050" },
    { cx: 88, cy: 36, r: 5, color: "#E07A47" },
    { cx: 18, cy: 74, r: 4.5, color: "#5D8D42" },
    { cx: 92, cy: 76, r: 5, color: "#C5E96B" },
    { cx: 56, cy: 94, r: 4.5, color: "#E07A47" },
  ];

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#0C2D20] via-[#123C28] to-[#0A251A] flex items-center justify-center overflow-hidden">
      <motion.div
        aria-hidden="true"
        animate={{ opacity: hovered ? 1 : 0.65, scale: hovered ? 1.2 : 1 }}
        transition={{ duration: 0.45, ease: MOTION_EASE.editorial }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,233,107,0.22),transparent_68%)]"
      />
      <motion.svg
        viewBox="0 0 112 112"
        animate={{ scale: hovered ? 1.07 : 1 }}
        transition={{ duration: 0.45, ease: MOTION_EASE.editorial }}
        className="w-full h-full p-2"
      >
        {/* Outer ring draws cleanly on hover */}
        <motion.path
          d="M56 20 L24 38 L18 74 L56 94 L92 76 L88 36 Z"
          fill="none"
          stroke="#5D8D42"
          strokeOpacity={hovered ? 0.85 : 0.45}
          strokeWidth="1.35"
          animate={hovered ? { pathLength: [0, 1] } : { pathLength: 1 }}
          transition={{ duration: 0.72, ease: MOTION_EASE.editorial }}
        />

        {/* Hub edges draw sequentially */}
        {nodes.map((n, i) => (
          <motion.line
            key={i}
            x1="56"
            y1="56"
            x2={n.cx}
            y2={n.cy}
            stroke={n.color}
            strokeOpacity={hovered ? 0.95 : 0.65}
            strokeWidth={hovered ? 1.7 : 1.4}
            strokeDasharray={i % 2 === 0 ? "none" : "3 3"}
            animate={hovered ? { pathLength: [0, 1] } : { pathLength: 1 }}
            transition={{
              duration: 0.42,
              delay: hovered ? i * 0.06 : 0,
              ease: MOTION_EASE.editorial,
            }}
          />
        ))}

        {/* Nodes illuminate sequentially */}
        {nodes.map((n, i) => (
          <motion.g
            key={i}
            animate={{ scale: hovered ? [1, 1.32, 1.08] : 1 }}
            transition={{
              duration: 0.42,
              delay: hovered ? 0.08 + i * 0.065 : 0,
            }}
            style={{ transformOrigin: `${n.cx}px ${n.cy}px` }}
          >
            <circle
              cx={n.cx}
              cy={n.cy}
              r={n.r + 3.2}
              fill={n.color}
              fillOpacity={hovered ? 0.34 : 0.18}
            />
            <circle cx={n.cx} cy={n.cy} r={n.r} fill={n.color} />
          </motion.g>
        ))}

        {/* Center alert hub */}
        <motion.circle
          cx="56"
          cy="56"
          r="18"
          fill="#E07A47"
          animate={{
            fillOpacity: hovered ? [0.22, 0.44, 0.28] : 0.2,
            scale: hovered ? [1, 1.15, 1.06] : 1,
          }}
          transition={{ duration: 0.55 }}
          style={{ transformOrigin: "56px 56px" }}
        />
        <circle
          cx="56"
          cy="56"
          r="13"
          fill="#0C2D20"
          stroke="#E07A47"
          strokeWidth="1.8"
        />
      </motion.svg>
      <motion.div
        animate={{ scale: hovered ? 1.15 : 1 }}
        transition={{ type: "spring", stiffness: 360, damping: 20 }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <AlertTriangle className="w-4.5 h-4.5 text-[#F29A67] stroke-[2.2]" />
      </motion.div>
    </div>
  );
}

/** Crisp cold-chain route optimizer thumbnail for Project 03 */
export function ColdChainVisual({ hovered = false }: { hovered?: boolean }) {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#0B2A1E] via-[#123C28] to-[#0D2E20] flex items-center justify-center overflow-hidden">
      <motion.svg
        viewBox="0 0 112 112"
        animate={{ scale: hovered ? 1.06 : 1 }}
        transition={{ duration: 0.45, ease: MOTION_EASE.editorial }}
        className="w-full h-full"
      >
        <rect x="0" y="0" width="112" height="112" fill="#0E3022" />
        <path
          d="M-4 32 L116 18 M-4 68 L116 52 M28 -4 L40 116 M74 -4 L86 116"
          stroke="#1D5037"
          strokeWidth="5"
        />
        <path d="M-4 92 L116 86" stroke="#1D5037" strokeWidth="3.5" />

        {/* Optimal cold-chain path draws across map on hover */}
        <motion.path
          d="M24 30 C46 28, 66 22, 68 42 C70 62, 34 62, 36 80"
          fill="none"
          stroke="#C5E96B"
          strokeWidth="3.1"
          strokeLinecap="round"
          initial={{ pathLength: 0.25 }}
          whileInView={{ pathLength: 1 }}
          animate={hovered ? { pathLength: [0, 1] } : undefined}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: hovered ? 0.78 : 1.0, ease: MOTION_EASE.editorial }}
        />

        {/* Secondary warm spoilage-risk segment */}
        <motion.path
          d="M68 42 C82 40, 88 54, 82 70"
          fill="none"
          stroke="#E59553"
          strokeWidth="2.2"
          strokeDasharray="3 3"
          strokeLinecap="round"
          animate={{ opacity: hovered ? 1 : 0.75 }}
          transition={{ duration: 0.35 }}
        />

        {/* Sequential location markers */}
        {[
          { cx: 24, cy: 30, fill: "#E59553", inner: "#FDF9F2", delay: 0 },
          { cx: 68, cy: 42, fill: "#C5E96B", inner: "#0C2D20", delay: 0.16 },
          { cx: 36, cy: 80, fill: "#C5E96B", inner: "#C5E96B", delay: 0.3 },
        ].map((m, idx) => (
          <motion.g
            key={idx}
            animate={{ scale: hovered ? [1, 1.35, 1.08] : 1 }}
            transition={{ duration: 0.38, delay: hovered ? m.delay : 0 }}
            style={{ transformOrigin: `${m.cx}px ${m.cy}px` }}
          >
            {idx === 2 && (
              <circle cx={m.cx} cy={m.cy} r="7.5" fill="#C5E96B" fillOpacity="0.28" />
            )}
            <circle cx={m.cx} cy={m.cy} r={idx === 2 ? 4.4 : 5.6} fill={m.fill} />
            <circle cx={m.cx} cy={m.cy} r="2.2" fill={m.inner} />
          </motion.g>
        ))}
      </motion.svg>

      {/* Top pin */}
      <motion.div
        animate={{ y: hovered ? -2.5 : 0 }}
        transition={{ duration: 0.35, ease: MOTION_EASE.editorial }}
        className="pointer-events-none absolute top-2 left-2.5"
      >
        <MapPin className="w-4 h-4 text-[#F2A667] fill-[#F2A667]/20" />
      </motion.div>

      {/* Delivery truck moves smoothly along route on hover */}
      <motion.div
        animate={{
          x: hovered ? -12 : 0,
          y: hovered ? -4 : 0,
        }}
        transition={{ duration: 0.65, ease: MOTION_EASE.editorial }}
        className="pointer-events-none absolute bottom-2 right-2.5 w-8 h-6 rounded-md bg-[#123C28]/95 border border-[#C5E96B]/45 flex items-center justify-center shadow-md"
      >
        <Truck className="w-4 h-4 text-[#C5E96B]" />
      </motion.div>
    </div>
  );
}
