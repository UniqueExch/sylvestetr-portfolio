import { navItems, siteConfig } from "@/data/site";
import { mailtoHref } from "@/lib/utils";
import { PlaceholderLabel } from "@/components/placeholder-label";
import { Container } from "@/components/ui/container";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Mail } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative border-t border-border py-12">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          <div>
            <p className="text-lg font-medium">{siteConfig.name}</p>
            <p className="mt-1 text-sm text-muted">{siteConfig.footerLine}</p>
          </div>
          <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted" aria-label="Footer">
            {navItems.map((item) => (
              <Link key={item.id} href={item.href} className="hover:text-foreground">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">
            © 2026 {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <a
              href={siteConfig.githubUrl}
              className="inline-flex items-center gap-1.5 text-muted hover:text-foreground"
              rel="noreferrer"
            >
              <GitHubIcon className="size-4" />
              GitHub
              {siteConfig.githubIsPlaceholder ? <PlaceholderLabel /> : null}
            </a>
            <a
              href={siteConfig.linkedinUrl}
              className="inline-flex items-center gap-1.5 text-muted hover:text-foreground"
              rel="noreferrer"
            >
              <LinkedInIcon className="size-4" />
              LinkedIn
              {siteConfig.linkedinIsPlaceholder ? <PlaceholderLabel /> : null}
            </a>
            <a
              href={mailtoHref(siteConfig.email)}
              className="inline-flex items-center gap-1.5 text-muted hover:text-foreground"
            >
              <Mail className="size-4" aria-hidden />
              Email
              {siteConfig.emailIsPlaceholder ? <PlaceholderLabel /> : null}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
