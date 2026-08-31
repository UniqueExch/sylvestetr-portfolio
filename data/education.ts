export type EducationItem = {
  id: string;
  degree: string;
  institution: string;
  areas: string[];
  note?: string;
};

export const education: EducationItem[] = [
  {
    id: "msc-big-data",
    degree: "MSc Big Data Technologies",
    institution: "Glasgow Caledonian University",
    areas: [
      "Big data systems",
      "Data processing",
      "Analytics",
      "Cloud-oriented data work",
      "Machine learning methods",
    ],
  },
  {
    id: "bsc-cs",
    degree: "BSc Computer Science",
    institution: "Michael Okpara University of Agriculture, Umudike",
    areas: [
      "Software development",
      "Algorithms and programming",
      "Computer systems",
      "Foundations of computing",
    ],
  },
];
