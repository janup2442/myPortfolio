// Social Links
export interface SocialLink {
  name: string;
  icon: string;
  url: string;
}

// Education
export interface EducationEntry {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description?: string;
  achievements?: string[];
}

// Experience
export interface ExperienceEntry {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  isCurrently?: boolean;
  description: string;
  technologies: string[];
  achievements?: string[];
}

// Project
export interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  technologies: string[];
  links: {
    github?: string;
    live?: string;
    demo?: string;
  };
  highlights?: string[];
  startDate?: string;
  endDate?: string;
}

// Skill
export interface Skill {
  id: string;
  name: string;
  icon?: string;
  level?: "beginner" | "intermediate" | "advanced" | "expert";
}

export interface SkillCategory {
  id: string;
  category: string;
  skills: Skill[];
}

// Certification
export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  image?: string;
  credentialUrl?: string;
  description: string;
}

// Portfolio Config
export interface PortfolioConfig {
  name: string;
  designation: string;
  tagline: string;
  profileImage?: string;
  bio: string;
  email?: string;
  phone?: string;
  location?: string;
  socialLinks: SocialLink[];
}
