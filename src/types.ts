export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  bullets: string[];
  skills: string[];
  highlightMetric?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  techStack: string[];
  category: "GenAI/LLM" | "Agentic Bot" | "Computer Vision" | "RAG & Search";
  githubUrl?: string;
  demoUrl?: string;
  hasInteractiveDemo?: boolean;
}

export interface ResearchPaper {
  id: string;
  title: string;
  publisher: "IEEE Xplore" | "Springer";
  url: string;
  abstract: string;
  year: string;
  doi?: string;
  citationsNote?: string;
}

export interface SlrStage {
  step: string;
  method: string;
  input: string;
  output: string;
}

export interface SlrScoreDistribution {
  score: number;
  count: number;
  description: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  hours?: string;
}

export interface Education {
  degree: string;
  institution: string;
  details: string;
  thesis?: string;
  publishedIn?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}
