export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export const siteConfig = {
  name: "HARPREET SINGH",
  role: "SOFTWARE ENGINEER",
  discipline: "JAVA · SPRING BOOT · AI · WEB",
  tagline: "I build practical software systems with a focus on backend engineering and intelligent applications.",
  heroBackground: "/images/golden-planet-hero.jpg",
  avatar: "/images/harpreet-portrait.jpg",
  about: {
    heading: "About",
    primaryStatement: "I build software that solves actual problems.",
    body: "I’m a software engineering student focused on Java, Spring Boot and backend development, while exploring AI and modern web technologies.",
  },
  resume: {
    path: "/resume/Harpreet-Singh-Resume.pdf",
    downloadName: "Harpreet-Singh-Resume.pdf",
  },
  socials: {
    github: "https://github.com/Harpreet-Singh413",
    linkedin: "https://www.linkedin.com/in/harpreet-singh-318a26318",
    leetcode: "https://leetcode.com/05FwixNrTF",
    email: "harpreetsinghbassan0307@gmail.com",
  },
  navItems: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ] as NavItem[],
  seo: {
    title: "Harpreet Singh — Software Engineer | Java, Spring Boot, AI",
    description: "Personal engineering portfolio of Harpreet Singh. Backend engineering, Java, Spring Boot, AI, and distributed web applications.",
    keywords: ["Harpreet Singh", "Software Engineer", "Java", "Spring Boot", "Backend Developer", "React", "AI", "LeetBoard"],
    url: "https://harpreetsingh.dev", // Canonical or configured
  }
};
