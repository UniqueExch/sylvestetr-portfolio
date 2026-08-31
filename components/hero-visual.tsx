"use client";

import { motion, useReducedMotion } from "motion/react";

const domains = [
  { label: "Software", x: "50%", y: "11%" },
  { label: "Cloud", x: "89%", y: "50%" },
  { label: "Full Stack", x: "50%", y: "89%" },
  { label: "AWS", x: "11%", y: "50%" },
];

export function HeroVisual() {
  const reduce = useReducedMotion();

  return (
    <div
      className="relative aspect-square w-full overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_24px_80px_-40px_rgba(0,0,0,0.7)]"
      role="img"
      aria-label="Visual map of software, cloud, full stack and AWS"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, var(--grid) 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--accent)_18%,transparent)_0%,transparent_62%)]"
        aria-hidden
      />

      <div className="absolute inset-[12%] rounded-full border border-border/80" aria-hidden />
      <div className="absolute inset-[22%] rounded-full border border-accent/20" aria-hidden />
      <div className="absolute inset-[34%] rounded-full border border-border" aria-hidden />

      {!reduce ? (
        <motion.div
          className="absolute inset-[12%] rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
          aria-hidden
        >
          <span className="absolute top-0 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
          <span className="absolute bottom-8 left-[12%] size-1 rounded-full bg-accent/70" />
        </motion.div>
      ) : null}

      {!reduce ? (
        <motion.div
          className="absolute inset-[22%] rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          aria-hidden
        >
          <span className="absolute right-[18%] bottom-[10%] size-1.5 rounded-full bg-accent-strong/80" />
        </motion.div>
      ) : null}

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden
      >
        <path
          d="M200 48 L352 200 L200 352 L48 200 Z"
          className="stroke-border"
          strokeWidth="1"
        />
        <path
          d="M200 48 L200 352 M48 200 L352 200"
          className="stroke-accent/20"
          strokeWidth="1"
        />
      </svg>

      {domains.map((domain) => (
        <span
          key={domain.label}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-border bg-surface-elevated/90 px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-foreground uppercase shadow-sm backdrop-blur-sm whitespace-nowrap"
          style={{ left: domain.x, top: domain.y }}
        >
          {domain.label}
        </span>
      ))}

      <div className="absolute top-1/2 left-1/2 flex size-[7.5rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-accent/35 bg-background/80 shadow-[0_0_40px_-12px_var(--accent)] backdrop-blur-md sm:size-32">
        <span className="font-mono text-[10px] tracking-[0.28em] text-accent uppercase">
          Profile
        </span>
        <span className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">SO</span>
      </div>
    </div>
  );
}
