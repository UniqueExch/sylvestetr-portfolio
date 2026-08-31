"use client";

import { motion, useReducedMotion } from "motion/react";

export function HeroVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-5 shadow-[0_24px_80px_-40px_rgba(0,0,0,0.7)] sm:p-6">
      <div className="mb-4 flex items-center justify-between font-mono text-[11px] text-muted">
        <span>profile.ts</span>
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-zinc-500/50" />
          <span className="size-2 rounded-full bg-zinc-500/50" />
          <span className="size-2 rounded-full bg-accent/70" />
        </span>
      </div>
      <pre className="overflow-x-auto font-mono text-[12px] leading-6 text-pretty sm:text-[13px]">
        <code>
          <span className="text-muted">const</span>{" "}
          <span className="text-accent">developer</span>
          <span className="text-muted"> = {"{"}</span>
          {"\n"}
          {"  "}name: <span className="text-foreground">&quot;Sylvester Onuorah&quot;</span>,
          {"\n"}
          {"  "}focus: [
          <span className="text-accent">
            &quot;Software&quot;, &quot;Cloud&quot;, &quot;Data&quot;, &quot;AI&quot;
          </span>
          ]
          {"\n"}
          <span className="text-muted">{"}"}</span>
        </code>
      </pre>

      <svg
        className="mt-6 h-36 w-full"
        viewBox="0 0 420 140"
        fill="none"
        role="img"
        aria-label="Abstract network of software, cloud, data and AI nodes"
      >
        <title>Technical focus network</title>
        <path
          d="M40 90 C 90 20, 150 20, 210 70 S 330 130, 380 50"
          stroke="currentColor"
          className="text-border"
          strokeWidth="1.2"
        />
        <path
          d="M50 40 C 140 80, 220 10, 370 100"
          stroke="currentColor"
          className="text-accent/30"
          strokeWidth="1"
        />
        {[
          { x: 48, y: 88, label: "SW" },
          { x: 140, y: 36, label: "AWS" },
          { x: 210, y: 72, label: "DATA" },
          { x: 300, y: 110, label: "ML" },
          { x: 372, y: 48, label: "AI" },
        ].map((node) => (
          <g key={node.label}>
            <circle cx={node.x} cy={node.y} r="16" className="fill-surface-elevated stroke-border" strokeWidth="1" />
            <text
              x={node.x}
              y={node.y + 3}
              textAnchor="middle"
              className="fill-muted"
              fontSize="8"
              fontFamily="ui-monospace, monospace"
            >
              {node.label}
            </text>
          </g>
        ))}
        {!reduce ? (
          <motion.circle
            r="3.5"
            className="fill-accent"
            initial={{ offsetDistance: "0%" }}
            animate={{ offsetDistance: "100%" }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            style={{ offsetPath: "path('M40 90 C 90 20, 150 20, 210 70 S 330 130, 380 50')" }}
          />
        ) : null}
      </svg>
    </div>
  );
}
