"use client";

import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/ui/section";
import { projectFilters, projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";

export function Projects() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");
  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.tags.includes(filter)),
    [filter],
  );

  return (
    <Section
      id="projects"
      eyebrow="Work"
      title="Featured Projects"
      description="Selected work and clearly marked concepts. Links and extra detail live in data/projects.ts."
    >
      <div className="mb-8 flex flex-wrap gap-2">
        {projectFilters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm",
              filter === item
                ? "border-foreground bg-foreground text-background"
                : "border-border text-muted hover:text-foreground",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
