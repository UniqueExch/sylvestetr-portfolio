"use client";

import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function Skills() {
  const [active, setActive] = useState("all");
  const visible =
    active === "all"
      ? skillCategories
      : skillCategories.filter((category) => category.id === active);

  return (
    <Section
      id="skills"
      eyebrow="Capabilities"
      title="Skills"
      description="The tools I use to design, build and ship software — from application code and APIs to AWS infrastructure and modern web interfaces."
    >
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActive("all")}
          className={cn(
            "rounded-full border px-3 py-1.5 text-sm",
            active === "all"
              ? "border-foreground bg-foreground text-background"
              : "border-border text-muted hover:text-foreground",
          )}
        >
          All
        </button>
        {skillCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setActive(category.id)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm",
              active === category.id
                ? "border-foreground bg-foreground text-background"
                : "border-border text-muted hover:text-foreground",
            )}
          >
            {category.label}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((category, index) => (
          <Reveal key={category.id} delay={index * 0.04}>
            <Card className="h-full p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/35">
              <h3 className="text-base font-medium">{category.label}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
