export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location?: string;
  points: string[];
  techStack: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    role: "FULL STACK DEVELOPER INTERN",
    organization: "Tata Steel Ltd",
    period: "Sep 2026 – Nov 2026",
    location: "Jamshedpur, India",
    points: [
      "Worked on a product management web application built with React, Tailwind CSS, MongoDB and Spring Boot.",
      "Built responsive React interfaces styled with Tailwind CSS.",
      "Contributed to developing and testing Spring Boot REST APIs using Postman.",
      "Helped debug frontend and backend issues and learned development workflow."
    ],
    techStack: ["React", "Tailwind CSS", "Spring Boot", "REST APIs", "Postman", "MongoDB"]
  }
];
