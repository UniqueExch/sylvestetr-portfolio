import { siteConfig } from "@/data/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    description: siteConfig.summary,
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Glasgow Caledonian University",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Michael Okpara University of Agriculture, Umudike",
      },
    ],
    knowsAbout: [
      "Software Development",
      "Cloud Computing",
      "AWS",
      "Python",
      "TypeScript",
      "Next.js",
      "Postgres",
      "Data Engineering",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
