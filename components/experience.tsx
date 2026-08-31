import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Practice"
      title="Professional Experience"
      description="I build software across the stack and on AWS — from application architecture and APIs to cloud services and shipped projects. The areas below summarise that work."
    >
      <ol className="relative space-y-0 border-l border-border ml-3">
        {experience.map((item, index) => (
          <li key={item.id} className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute top-1.5 -left-[5px] size-2.5 rounded-full bg-accent" />
            <Reveal delay={index * 0.04}>
              <p className="font-mono text-[11px] tracking-wider text-muted uppercase">
                {item.kind === "practice" ? "Technical experience" : item.organization}
                {item.period ? ` · ${item.period}` : ""}
              </p>
              <h3 className="mt-1 text-lg font-medium">{item.title}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{item.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
