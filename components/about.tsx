import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/data/site";
import { Fingerprint } from "lucide-react";

const rows = [
  { label: "Profile", value: siteConfig.profile.role },
  { label: "Focus", value: siteConfig.profile.focus },
  { label: "Education", value: siteConfig.profile.education },
  { label: "Location", value: siteConfig.profile.location },
];

export function About() {
  return (
    <Section id="about" eyebrow="About" title="About Me">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <Reveal>
          <div className="max-w-xl space-y-4 text-[15px] leading-7 text-muted">
            <p className="text-foreground">{siteConfig.about}</p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
                Technical profile
              </p>
              <span
                className="inline-flex size-9 items-center justify-center rounded-full border border-accent/25 bg-accent/10 text-accent shadow-[0_0_20px_-8px_var(--accent)]"
                aria-hidden
              >
                <Fingerprint className="size-4" strokeWidth={1.75} />
              </span>
            </div>
            <dl className="space-y-4">
              {rows.map((row) => (
                <div key={row.label} className="border-t border-border pt-4 first:border-0 first:pt-0">
                  <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium">{row.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
