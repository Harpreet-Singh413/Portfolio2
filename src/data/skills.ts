export interface SkillItem {
  id: string;
  name: string;
  category: string;
  description: string;
  iconType: 'svg' | 'glyph';
  glyphText?: string;
  brandColor: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core languages for systems, backend services, and scripting",
    items: [
      { id: "java", name: "Java", category: "Languages", description: "Primary OOP language for enterprise backend services and concurrency", iconType: "svg", brandColor: "#EA2D2E" },
      { id: "javascript", name: "JavaScript", category: "Languages", description: "Modern ES6+ frontend interactivity and runtime scripting", iconType: "svg", brandColor: "#F7DF1E" },
      { id: "cpp", name: "C++", category: "Languages", description: "High-performance systems programming and algorithm implementation", iconType: "svg", brandColor: "#00599C" },
      { id: "c", name: "C", category: "Languages", description: "Foundational procedural programming and memory management", iconType: "svg", brandColor: "#A8B9CC" },
      { id: "python", name: "Python", category: "Languages", description: "Scripting, rapid prototyping, and AI/ML exploration", iconType: "svg", brandColor: "#3776AB" },
    ]
  },
  {
    id: "backend",
    title: "Backend & Systems",
    description: "Robust architectural components, secure APIs, and authentication",
    items: [
      { id: "springboot", name: "Spring Boot", category: "Backend", description: "Production-grade microservices, dependency injection, and REST controllers", iconType: "svg", brandColor: "#6DB33F" },
      { id: "springsecurity", name: "Spring Security", category: "Backend", description: "Security filter chains, role authorization, and method-level protection", iconType: "svg", brandColor: "#6DB33F" },
      { id: "jwtauth", name: "JWT Authentication", category: "Backend", description: "Stateless claims-based token verification and secure access delegation", iconType: "svg", brandColor: "#FB015B" },
      { id: "restapi", name: "RESTful APIs", category: "Backend", description: "Stateless HTTP resource endpoints, DTO contracts, and RFC status compliance", iconType: "glyph", glyphText: "REST", brandColor: "#10B981" },
    ]
  },
  {
    id: "databases",
    title: "Databases & Storage",
    description: "Relational modeling, indexing, ACID transactions, and document stores",
    items: [
      { id: "postgresql", name: "PostgreSQL", category: "Databases", description: "Advanced relational database, complex queries, and ACID transactional integrity", iconType: "svg", brandColor: "#4169E1" },
      { id: "mysql", name: "MySQL", category: "Databases", description: "Structured relational tables, foreign key constraints, and indexing", iconType: "svg", brandColor: "#4479A1" },
      { id: "mongodb", name: "MongoDB", category: "Databases", description: "NoSQL document persistence, schema flexibility, and aggregation pipelines", iconType: "svg", brandColor: "#47A248" },
    ]
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    description: "Component architecture, responsive layouts, and design systems",
    items: [
      { id: "react", name: "React", category: "Frontend", description: "Component state lifecycles, hooks, and virtual DOM rendering", iconType: "svg", brandColor: "#61DAFB" },
      { id: "tailwind", name: "Tailwind CSS", category: "Frontend", description: "Utility-first CSS architecture and design token systems", iconType: "svg", brandColor: "#06B6D4" },
      { id: "html5", name: "HTML5", category: "Frontend", description: "Accessible semantic structure, DOM standards, and metadata", iconType: "svg", brandColor: "#E34F26" },
      { id: "css3", name: "CSS3", category: "Frontend", description: "Modern responsive layouts, Flexbox, Grid, and CSS variables", iconType: "svg", brandColor: "#1572B6" },
    ]
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    description: "Version control, containerization, deployment, and testing infrastructure",
    items: [
      { id: "git", name: "Git", category: "Tools", description: "Distributed version control, branching models, and commit history", iconType: "svg", brandColor: "#F03C2E" },
      { id: "github", name: "GitHub", category: "Tools", description: "Collaborative code reviews, repository management, and CI/CD workflows", iconType: "svg", brandColor: "#F0F6FC" },
      { id: "docker", name: "Docker", category: "Tools", description: "Containerized application packaging, images, and isolated runtimes", iconType: "svg", brandColor: "#2496ED" },
      { id: "postman", name: "Postman", category: "Tools", description: "API contract testing, automated request suites, and endpoint debugging", iconType: "svg", brandColor: "#FF6C37" },
      { id: "vercel", name: "Vercel", category: "Tools", description: "Edge distribution, static assets, and automated frontend deployment", iconType: "svg", brandColor: "#FFFFFF" },
      { id: "render", name: "Render", category: "Tools", description: "Cloud application hosting and container deployment", iconType: "svg", brandColor: "#46E3B7" },
    ]
  },
  {
    id: "core-concepts",
    title: "Core Computer Science",
    description: "Fundamental engineering theories and systems principles",
    items: [
      { id: "dsa", name: "Data Structures & Algorithms", category: "Core Concepts", description: "Time/space complexity analysis, graph algorithms, and data structures", iconType: "glyph", glyphText: "DSA", brandColor: "#F59E0B" },
      { id: "oop", name: "OOP", category: "Core Concepts", description: "Encapsulation, inheritance, polymorphism, and abstraction design patterns", iconType: "glyph", glyphText: "OOP", brandColor: "#8B5CF6" },
      { id: "dbms", name: "DBMS", category: "Core Concepts", description: "Normalization, ACID properties, transaction concurrency, and indexing", iconType: "glyph", glyphText: "DBMS", brandColor: "#06B6D4" },
      { id: "cn", name: "Computer Networks", category: "Core Concepts", description: "TCP/IP model, HTTP/HTTPS protocols, DNS resolution, and socket communication", iconType: "glyph", glyphText: "NET", brandColor: "#EC4899" },
    ]
  }
];
