"use client";

import { HeroVisual } from "@/components/hero-visual";
import { buttonLinkClass } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, Download } from "lucide-react";
import Link from "next/link";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="home" className="relative scroll-mt-24 overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24">
      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase sm:text-xs">
            {siteConfig.eyebrow}
          </p>
          <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-pretty sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            {siteConfig.headline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted text-pretty sm:text-[17px]">
            {siteConfig.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#projects" className={buttonLinkClass("primary")}>
              View My Work
              <ArrowDownRight className="size-4" aria-hidden />
            </Link>
            <Link href="/#contact" className={buttonLinkClass("secondary")}>
              Let&apos;s Connect
            </Link>
            <a href={siteConfig.cvPath} className={cn(buttonLinkClass("ghost"), "px-4")}>
              <Download className="size-4" aria-hidden />
              Download CV
            </a>
          </div>
          <p className="mt-3 max-w-md text-xs text-muted">
            CV file: place your PDF at <code className="font-mono">public/Sylvester-Onuorah-CV.pdf</code>.
          </p>
        </motion.div>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroVisual />
        </motion.div>
      </Container>
    </section>
  );
}
