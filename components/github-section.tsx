import { buttonLinkClass } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/data/site";
import { GitHubIcon } from "@/components/icons";
import Link from "next/link";

export function GithubSection() {
  return (
    <Section
      id="code"
      eyebrow="Source"
      title="Explore My Code"
      description="Interested in how I approach problems? Explore my repositories, experiments and technical projects."
    >
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={siteConfig.githubUrl}
          className={buttonLinkClass("primary")}
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitHubIcon className="size-4" />
          GitHub
        </a>
        <Link href="/#projects" className={buttonLinkClass("secondary")}>
          View Projects
        </Link>
      </div>
    </Section>
  );
}
