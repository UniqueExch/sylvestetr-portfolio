import { About } from "@/components/about";
import { CloudSection } from "@/components/cloud-section";
import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { GithubSection } from "@/components/github-section";
import { Hero } from "@/components/hero";
import { Philosophy } from "@/components/philosophy";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <CloudSection />
      <Philosophy />
      <GithubSection />
      <Contact />
    </>
  );
}
