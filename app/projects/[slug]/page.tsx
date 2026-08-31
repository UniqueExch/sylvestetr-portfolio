import { PlaceholderLabel } from "@/components/placeholder-label";
import { ProjectVisual } from "@/components/project-visual";
import { Badge } from "@/components/ui/badge";
import { buttonLinkClass } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { getProject, getProjectSlugs } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { GitHubIcon } from "@/components/icons";
import { ArrowLeft, Globe } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return { title: "Project not found" };
  }
  return {
    title: project.name,
    description: project.shortDescription,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const githubHref = project.githubUrl ?? siteConfig.githubUrl;

  const sections = [
    { title: "Overview", body: project.overview },
    { title: "Problem", body: project.problem },
    { title: "Solution", body: project.solution },
    { title: "Architecture", body: project.architecture },
  ];

  return (
    <article className="pb-24">
      <Container className="max-w-3xl pt-10">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to projects
        </Link>
        <div className="mt-8 overflow-hidden rounded-3xl border border-border">
          <ProjectVisual slug={project.slug} name={project.name} />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {project.isPlaceholder ? <PlaceholderLabel /> : null}
          {project.isConcept ? <PlaceholderLabel>Concept</PlaceholderLabel> : null}
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-pretty sm:text-4xl">
          {project.name}
        </h1>
        <p className="mt-4 text-muted">{project.shortDescription}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <a
            href={githubHref}
            className={buttonLinkClass("secondary")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon className="size-4" />
            GitHub
          </a>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              className={buttonLinkClass("secondary")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Globe className="size-4" />
              Live demo
            </a>
          ) : (
            <span className={cn(buttonLinkClass("secondary"), "cursor-not-allowed opacity-55")}>
              <Globe className="size-4" />
              Live demo
              <PlaceholderLabel />
            </span>
          )}
        </div>
      </Container>
      <Container className="mt-12 max-w-3xl space-y-6">
        {sections.map((section) => (
          <Card key={section.title} className="p-6">
            <h2 className="text-lg font-medium">{section.title}</h2>
            <div className="mt-2 space-y-3 text-sm leading-7 text-muted">
              {section.body.split("\n\n").map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </Card>
        ))}
        {project.flow && project.flow.length > 0 ? (
          <Card className="p-6">
            <h2 className="text-lg font-medium">How it works</h2>
            <ol className="mt-4 grid gap-4 sm:grid-cols-2">
              {project.flow.map((step) => (
                <li key={step.number} className="rounded-xl border border-border p-4">
                  <p className="font-mono text-[11px] tracking-wider text-accent">{step.number}</p>
                  <h3 className="mt-2 font-medium">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{step.description}</p>
                </li>
              ))}
            </ol>
          </Card>
        ) : null}
        {project.surfaces && project.surfaces.length > 0 ? (
          <Card className="p-6">
            <h2 className="text-lg font-medium">Product surfaces</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
              {project.surfaces.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        ) : null}
        {project.apiCapabilities && project.apiCapabilities.length > 0 ? (
          <Card className="p-6">
            <h2 className="text-lg font-medium">API</h2>
            {project.apiIntro ? (
              <p className="mt-2 text-sm leading-7 text-muted">{project.apiIntro}</p>
            ) : null}
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
              {project.apiCapabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        ) : null}
        {project.security && project.security.length > 0 ? (
          <Card className="p-6">
            <h2 className="text-lg font-medium">Security</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
              {project.security.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        ) : null}
        <Card className="p-6">
          <h2 className="text-lg font-medium">Technologies</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="text-lg font-medium">Key features</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </Card>
        <Card className="p-6">
          <h2 className="text-lg font-medium">Challenges</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
            {project.challenges.map((challenge) => (
              <li key={challenge}>{challenge}</li>
            ))}
          </ul>
        </Card>
        {project.notes && project.notes.length > 0 ? (
          <Card className="p-6">
            <h2 className="text-lg font-medium">Notes</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
              {project.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </Card>
        ) : null}
        {project.results && project.results.length > 0 ? (
          <Card className="p-6">
            <h2 className="text-lg font-medium">Results</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
              {project.results.map((result) => (
                <li key={result}>{result}</li>
              ))}
            </ul>
          </Card>
        ) : null}
      </Container>
    </article>
  );
}
