export interface SystemFlowStep {
  label: string;
  subtext: string;
  role: 'client' | 'gateway' | 'service' | 'storage' | 'external';
}

export interface Project {
  number: string;
  id: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  features: string[];
  image?: string; // e.g. "/images/projects/leetboard.png"
  links: {
    live: string;
    github: string;
  };
  systemFlow: SystemFlowStep[];
}

export const projectsData: Project[] = [
  {
    number: "01",
    id: "leetboard",
    title: "LeetBoard",
    tagline: "Competitive LeetCode progress tracker with real-time leaderboards & automated synchronization",
    description: "A competitive LeetCode progress tracker engineered with real-time leaderboards, Google OAuth2 authentication, and automated statistics synchronization. Solves the friction of manual progress tracking by continuously polling the official LeetCode GraphQL API on a scheduled cron cadence.",
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "OAuth2",
      "JWT",
      "PostgreSQL",
      "React",
      "Vite",
      "WebFlux / WebClient"
    ],
    features: [
      "Google OAuth2 authentication & session bootstrapping",
      "LeetCode account linking with GraphQL validation",
      "Real-time personal statistics dashboard (Easy / Medium / Hard)",
      "Global leaderboard with difficulty-weighted ranking algorithm",
      "Automated statistics background synchronization every 6 hours",
      "Stateless JWT authorization protecting API routes",
      "Reactive WebClient integration for low-latency external queries",
      "Responsive, data-dense editorial interface"
    ],
    image: "/images/projects/leetboard.jpg",
    links: {
      live: "https://leet-board-ebon.vercel.app",
      github: "https://github.com/Harpreet-Singh413/LeetBoard"
    },
    systemFlow: [
      { label: "Client Layer", subtext: "React 18 + Vite SPA", role: "client" },
      { label: "Security & Auth", subtext: "OAuth2 + Stateless JWT", role: "gateway" },
      { label: "Spring Boot Core", subtext: "Sync Scheduler & REST APIs", role: "service" },
      { label: "LeetCode API", subtext: "GraphQL WebClient Sync (6h)", role: "external" },
      { label: "Persistent Storage", subtext: "PostgreSQL Database", role: "storage" }
    ]
  },
  {
    number: "02",
    id: "student-management-system",
    title: "Student Management System",
    tagline: "Role-aware academic platform enforcing ownership, RBAC, and exam grading",
    description: "A comprehensive academic management system designed around strict role-based access control, secure student and teacher records, attendance monitoring, and examination grading pipelines. Implements fine-grained ownership enforcement across administrative boundaries.",
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "PostgreSQL",
      "React",
      "Vite",
      "Tailwind CSS",
      "REST APIs",
      "JPA/Hibernate",
      "Swagger/OpenAPI",
      "JUnit / Mockito"
    ],
    features: [
      "Multi-role security architecture: Admin, Teacher, and Student roles",
      "Stateless JWT authentication with method-level authorization",
      "Strict ownership enforcement preventing cross-student data leakage",
      "Department, course, and academic curriculum management",
      "Attendance tracking and automated grading calculation workflows",
      "Examination transcripts generation and academic records export",
      "Paginated, filtered REST APIs compliant with OpenAPI 3.0 specs",
      "Comprehensive unit and integration test suites with JUnit and Mockito"
    ],
    image: "/images/projects/student-management-system.png",
    links: {
      live: "https://student-management-system-two-fawn.vercel.app",
      github: "https://github.com/Harpreet-Singh413/Student_Management_System"
    },
    systemFlow: [
      { label: "Client Layer", subtext: "React + Vite + Tailwind", role: "client" },
      { label: "API Gateway", subtext: "Spring Security + RBAC Filter", role: "gateway" },
      { label: "Service Layer", subtext: "Business Logic & OpenAPI", role: "service" },
      { label: "JPA / Hibernate", subtext: "Entity Validation & Mapping", role: "service" },
      { label: "Relational Store", subtext: "PostgreSQL Relational DB", role: "storage" }
    ]
  }
];
