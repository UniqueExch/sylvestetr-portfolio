import { PlaceholderLabel } from "@/components/placeholder-label";
import { Badge } from "@/components/ui/badge";
import { buttonLinkClass } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { GitHubIcon } from "@/components/icons";
import { ArrowUpRight, Globe } from "lucide-react";
import Link from "next/link";
import { ProjectVisual } from "@/components/project-visual";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-0.5 hover:border-accent/35">
      <ProjectVisual slug={project.slug} name={project.name} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-medium text-pretty">{project.name}</h3>
          {project.isPlaceholder ? <PlaceholderLabel /> : null}
          {project.isConcept ? <PlaceholderLabel>Concept</PlaceholderLabel> : null}
        </div>
        <p className="mt-2 text-sm leading-6 text-muted">{project.shortDescription}</p>
        <p className="mt-3 text-sm text-foreground">
          <span className="font-mono text-[11px] tracking-wider text-muted uppercase">
            Problem{" "}
          </span>
          {project.problem}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.githubUrl ? (
            <a href={project.githubUrl} className={buttonLinkClass("secondary")} rel="noreferrer">
              <GitHubIcon className="size-4" />
              GitHub
            </a>
          ) : (
            <span className={cn(buttonLinkClass("secondary"), "cursor-not-allowed opacity-55")}>
              <GitHubIcon className="size-4" />
              GitHub
              <PlaceholderLabel />
            </span>
          )}
          {project.liveUrl ? (
            <a href={project.liveUrl} className={buttonLinkClass("secondary")} rel="noreferrer">
              <Globe className="size-4" aria-hidden />
              Live Demo
            </a>
          ) : (
            <span className={cn(buttonLinkClass("secondary"), "cursor-not-allowed opacity-55")}>
              <Globe className="size-4" aria-hidden />
              Live Demo
              <PlaceholderLabel />
            </span>
          )}
          <Link href={`/projects/${project.slug}`} className={buttonLinkClass("primary")}>
            View Details
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </Card>
  );
}
