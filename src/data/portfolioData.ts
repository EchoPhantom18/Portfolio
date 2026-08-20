export const HERO_SILHOUETTE_IMAGE = "/hero_silhouette.png";
export const HERO_PORTRAIT_IMAGE = "/tanmay.png";

export const PERSONAL_INFO = {
  name: "Tanmay Varma",
  education: "B.Tech CSE — AI & ML",
  university: "GLA University, Mathura",
  role: "Developer • AI/ML Enthusiast • Problem Solver",
  description: "Building practical software and AI-powered solutions with a focus on clean design, intelligent systems, and real-world impact.",
  aboutText: "I am a B.Tech CSE student specializing in AI & ML who enjoys building full-stack applications, AI-powered tools, and practical software projects.",
  email: "varmatanmay30@gmail.com",
};

export const SOCIAL_LINKS = {
  github: "https://github.com/EchoPhantom18",
  linkedin: "https://www.linkedin.com/in/tanmay-varma-755518397/",
  email: "mailto:varmatanmay30@gmail.com",
};

export interface SkillCategory {
  category: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Programming",
    skills: ["Python", "C", "Java", "JavaScript"]
  },
  {
    category: "Web Development",
    skills: ["HTML", "CSS", "React", "Tailwind CSS", "Node.js", "Express.js"]
  },
  {
    category: "AI / ML",
    skills: ["Machine Learning", "AI Applications", "Data Analysis", "Python ML ecosystem"]
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "VS Code", "REST APIs"]
  }
];

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl: string;
}

export const PROJECTS: Project[] = [
  {
    id: "dependguard",
    number: "01",
    title: "DependGuard",
    category: "Security / Full-Stack",
    description: "Dependency security scanner that analyzes dependency manifests, identifies vulnerabilities, calculates risk, and generates safer dependency configurations.",
    technologies: ["React", "Flask", "Python", "PostgreSQL"],
    liveUrl: "https://dependguard-frontend.onrender.com",
    githubUrl: "https://github.com/EchoPhantom18/dependguard"
  },
  {
    id: "mind-mirror",
    number: "02",
    title: "MIND_MIRROR",
    category: "AI Companion",
    description: "AI-powered self-reflection companion designed to provide an interactive conversational experience.",
    technologies: ["AI", "Python", "React", "LLM APIs"],
    liveUrl: "https://mind-mirror-pise.onrender.com/",
    githubUrl: "https://github.com/EchoPhantom18/MIND_MIRROR"
  },
  {
    id: "medivoice",
    number: "03",
    title: "MEDIVOICE",
    category: "AI Healthcare",
    description: "AI/voice-focused healthcare platform designed around collecting and organizing treatment intelligence.",
    technologies: ["React", "Python", "AI", "REST APIs"],
    liveUrl: "https://medivoice-tahs.onrender.com/",
    githubUrl: "https://github.com/EchoPhantom18/MEDIVOICE"
  },
  {
    id: "resume-parser-ai",
    number: "04",
    title: "Resume Parser AI",
    category: "Full-Stack AI",
    description: "Full-stack AI application that parses resumes, compares them against job descriptions, and provides ATS-style matching insights.",
    technologies: ["React", "FastAPI", "Python", "SQLite"],
    liveUrl: "https://resume-parser-ai-65ia.onrender.com",
    githubUrl: "https://github.com/EchoPhantom18/Resume_ParserAI"
  }
];

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  description: string;
  badge?: string;
}

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    period: "2025 — Present",
    role: "B.Tech CSE — AI & ML",
    organization: "GLA University, Mathura",
    description: "Specializing in Artificial Intelligence, Machine Learning algorithms, and Full-Stack Engineering principles.",
    badge: "Undergraduate"
  },
  {
    period: "2025 — Present",
    role: "Full-Stack & AI Project Engineering",
    organization: "Independent Open-Source Build",
    description: "Engineered high-impact applications including DependGuard security scanner, MEDIVOICE healthcare intelligence, MIND_MIRROR AI, and Resume Parser AI.",
    badge: "Building"
  },
  {
    period: "Certified",
    role: "Microsoft Azure Fundamentals (AZ-900)",
    organization: "Microsoft",
    description: "Validated fundamental cloud concepts, Azure security, compliance, core services, and AI/cloud workload management.",
    badge: "Certification"
  }
];
