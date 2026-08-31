import { CloudDiagram } from "@/components/cloud-diagram";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { awsServices } from "@/data/site";

export function CloudSection() {
  return (
    <Section
      id="cloud"
      eyebrow="Infrastructure"
      title="Cloud & Infrastructure"
      description="AWS building blocks I work with. The diagram is illustrative — not a claimed production architecture."
    >
      <Reveal>
        <Card className="p-6">
          <p className="font-mono text-[11px] tracking-wider text-muted uppercase">
            Illustrative request path
          </p>
          <div className="mt-4">
            <CloudDiagram />
          </div>
          <p className="mt-2 text-xs text-muted">
            User → CloudFront → Application → AWS Services → Database / Storage
          </p>
        </Card>
      </Reveal>
      <div className="mt-6 flex flex-wrap gap-2">
        {awsServices.map((service) => (
          <Badge key={service}>{service}</Badge>
        ))}
      </div>
    </Section>
  );
}
