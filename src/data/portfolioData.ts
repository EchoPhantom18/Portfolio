export const HERO_SILHOUETTE_IMAGE = "/hero_silhouette.png";
export const HERO_PORTRAIT_IMAGE = "/tanmay.png";

export const PERSONAL_INFO = {
  name: "Tanmay Varma",
  education: "B.Tech CSE — AI & ML",
  university: "GLA University, Mathura",
  role: "Developer • AI/ML Enthusiast • Problem Solver",
  description: "Building practical software and AI-powered solutions with a focus on clean design, intelligent systems, and real-world impact.",
  aboutText: "I am a B.Tech CSE student specializing in AI & ML at GLA University, Mathura who enjoys building full-stack applications, AI-powered tools, cybersecurity utilities, and practical software projects.",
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
    skills: ["Machine Learning", "AI Applications", "TensorFlow Ecosystem", "Python ML Stack"]
  },
  {
    category: "Tools & Security",
    skills: ["Git", "GitHub", "VS Code", "REST APIs", "Azure Cloud", "Vulnerability Analysis"]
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
  },
  {
    id: "salessphere",
    number: "05",
    title: "SalesSphere",
    category: "Analytics / Full-Stack",
    description: "Executive sales & revenue analytics dashboard with live PostgreSQL data synchronization via Supabase, date filtering, dynamic KPI metrics, team collaboration tools, and CSV exports.",
    technologies: ["React", "Tailwind CSS", "TypeScript", "Supabase", "PostgreSQL"],
    liveUrl: "https://sales-dashboard-b0eu.onrender.com/",
    githubUrl: "https://github.com/EchoPhantom18/SalesSphere"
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
    description: "Pursuing Computer Science Engineering specializing in Artificial Intelligence, Machine Learning, Data Structures, and Full-Stack Engineering.",
    badge: "Education"
  },
  {
    period: "May 21, 2026",
    role: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    organization: "Microsoft",
    description: "Official certification validating core cloud concepts, Azure architecture, cloud security, compliance, and cloud workload management. Verification Code: MuXH-sF7K.",
    badge: "Microsoft Certification"
  },
  {
    period: "March 14–15, 2026",
    role: "HackCrux 2026 — AI & ML Hackathon",
    organization: "LNMIIT • TensorFlow User Group Jaipur",
    description: "Participated in HackCrux V2.0.0 technical hackathon, recognized for technical innovation, AI applications, and collaborative engineering.",
    badge: "AI Hackathon"
  },
  {
    period: "2026",
    role: "INTRUSION X SE — 36-Hour Cybersecurity Hackathon",
    organization: "Cyberonites • GLA University",
    description: "Participated in a 36-hour technical cybersecurity hackathon emphasizing practical security skills, vulnerability assessment, and awareness across multiple security domains.",
    badge: "Cybersecurity Hackathon"
  },
  {
    period: "2025 — Present",
    role: "Full-Stack & AI Systems Developer",
    organization: "Independent Projects",
    description: "Engineered high-impact software including SalesSphere executive sales dashboard, DependGuard security scanner, MEDIVOICE healthcare intelligence, MIND_MIRROR AI, and Resume Parser AI.",
    badge: "Building"
  }
];

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  image: string;
  description: string;
  category: string;
  badgeText: string;
  skills: string[];
}

export const CERTIFICATIONS: CertificateItem[] = [
  {
    id: "azure-az900",
    title: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    date: "May 21, 2026",
    credentialId: "MuXH-sF7K",
    verifyUrl: "https://verify.certiport.com",
    image: "/certificates/azure_az900.jpg",
    description: "Official certification by Microsoft validating foundational knowledge of cloud services, Azure architecture, security, privacy, compliance, and cloud computing principles.",
    category: "Cloud Computing & AI",
    badgeText: "Microsoft Certified",
    skills: ["Azure Cloud", "Cloud Architecture", "Cloud Security", "Workload Management"]
  },
  {
    id: "hackcrux-2026",
    title: "HackCrux 2026 — AI & Technical Hackathon",
    issuer: "LNMIIT & TensorFlow User Group Jaipur",
    date: "March 14–15, 2026",
    image: "/certificates/hackcrux_2026.jpg",
    description: "Certificate of Participation for HackCrux V2.0.0 hackathon organized by LNMIIT and TensorFlow User Group Jaipur, recognizing outstanding innovation, technical brilliance, and teamwork.",
    category: "AI & Hackathons",
    badgeText: "TensorFlow & LNMIIT",
    skills: ["TensorFlow", "AI Innovation", "Hackathon Prototyping", "Team Building"]
  },
  {
    id: "intrusion-x-se",
    title: "INTRUSION X SE — Cybersecurity Hackathon",
    issuer: "Cyberonites • GLA University Mathura",
    date: "2026",
    image: "/certificates/intrusion_x_se.jpg",
    description: "Certificate of Participation for completing a 36-hour technical cybersecurity hackathon focused on vulnerability assessment, practical security skills, and multi-domain defense strategies.",
    category: "Cybersecurity & Hackathons",
    badgeText: "Cybersecurity Hackathon",
    skills: ["Cybersecurity", "Vulnerability Analysis", "Ethical Hacking Concepts", "Defense Strategies"]
  }
];
