import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { principles } from "@/data/philosophy";
import { Code2, Layers, Rocket, Search } from "lucide-react";

const icons = {
  search: Search,
  layers: Layers,
  code: Code2,
  rocket: Rocket,
} as const;

export function Philosophy() {
  return (
    <Section
      id="philosophy"
      eyebrow="Approach"
      title="How I Build"
      description="A short working loop I use on software, cloud, and data problems."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {principles.map((item, index) => {
          const Icon = icons[item.icon];
          return (
            <Reveal key={item.number} delay={index * 0.05}>
              <Card className="h-full p-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-sm text-accent">{item.number}</span>
                  <Icon className="size-5 text-muted" aria-hidden />
                </div>
                <h3 className="mt-6 text-lg font-medium">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
