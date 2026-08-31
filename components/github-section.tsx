import { PlaceholderLabel } from "@/components/placeholder-label";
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
        <a href={siteConfig.githubUrl} className={buttonLinkClass("primary")} rel="noreferrer">
          <GitHubIcon className="size-4" />
          GitHub
        </a>
        {siteConfig.githubIsPlaceholder ? <PlaceholderLabel>Replace URL</PlaceholderLabel> : null}
        <Link href="/#projects" className={buttonLinkClass("secondary")}>
          View Projects
        </Link>
      </div>
    </Section>
  );
}
