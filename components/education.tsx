import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { education } from "@/data/education";
import { GraduationCap } from "lucide-react";

export function Education() {
  return (
    <Section id="education" eyebrow="Study" title="Education">
      <div className="grid gap-4 md:grid-cols-2">
        {education.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.05}>
            <Card className="h-full p-6">
              <GraduationCap className="size-5 text-accent" aria-hidden />
              <h3 className="mt-4 text-lg font-medium">{item.degree}</h3>
              <p className="mt-1 text-sm text-muted">{item.institution}</p>
              <p className="mt-4 font-mono text-[11px] tracking-wider text-muted uppercase">
                Relevant areas
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {item.areas.map((area) => (
                  <Badge key={area}>{area}</Badge>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
