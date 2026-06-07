import type {
  PortfolioConfig,
  EducationEntry,
  ExperienceEntry,
  Project,
  SkillCategory,
  Certification,
} from "./types";

export const portfolioConfig: PortfolioConfig = {
  name: "Anup Jaiswal",
  designation: "Generative AI Engineer",
  tagline: "Building industry grade AI solutions",
  bio: "Passionate Software Engineer with expertise in building AI solutions, scalable machine learning automation pipelines, and Generative AI solutions. Goal oriented and always ready to be deployed.",
  email: "janup2442@gmail.com",
  phone: "+91 9219267391",
  location: "India",
  socialLinks: [
    {
      name: "LinkedIn",
      icon: "Linkedin",
      url: "https://www.linkedin.com/in/anup-jaiswal-5036b7228/",
    },
    {
      name: "GitHub",
      icon: "Github",
      url: "https://github.com/janup2442",
    },
    {
      name: "YouTube",
      icon: "Youtube",
      url: "https://www.youtube.com/@officialAnupJaiswal",
    },
    {
      name: "CodeChef",
      icon: "Code",
      url: "TOD",
    },
    {
      name: "Resume",
      icon: "Resume",
      url: "https://drive.google.com/file/d/1hTwJWVs86wOSsX2Ejx5f01NGzLzImbdP/view?usp=sharing",
    },
  ],
};

export const educationData: EducationEntry[] = [
  {
    id: "edu-001",
    school: "Madan Mohan Malaviya University Of Technology, Gorakhpur, Uttar Pradesh, India",
    degree: "Bachelor of Technology",
    field: "Electrical Engineering with Minor in Computer Science (ML and IoT)",
    startDate: "Nov 2022",
    endDate: "May 2026",
    description:
      "Focused on optimization algorithms, electrical machines, power systems, and control system engineering.",
  },
  {
    id: "edu-002",
    school: "Madan Mohan Malaviya University Of Technology, Gorakhpur, Uttar Pradesh, India",
    degree: "Associate Minor Degree",
    field: "Computer Science (ML and IoT)",
    startDate: "Oct 2023",
    endDate: "May 2026",
    description:
      "Minor degree focused on machine learning, IoT, and applied computer science concepts.",
  },
];

export const experienceData: ExperienceEntry[] = [
  {
    id: "exp-001",
    company: "Kanpur Classic Leathers",
    position: "Full Stack Intern",
    startDate: "Jan 2024",
    endDate: "June 2024",
    isCurrently: false,
    description:
      "Developed REST APIs, secured endpoints, configured session management, and built the UI with vanilla CSS.",
    technologies: ["HTML5", "Bootstrap", "JavaScript", "PHP", "MySQL", "XAMPP", "SQL"],
    achievements: [
      "Implemented MVC software architecture with SQL database support",
      "Built admin control panel, inventory management, and order management system",
    ],
  },
  {
    id: "exp-002",
    company: "Ybi Foundation",
    position: "Data Science and Machine Learning Intern",
    startDate: "May 2024",
    endDate: "June 2024",
    description:
      "Performed exploratory data analysis, data segmentation, feature engineering, and optimization on large datasets.",
    technologies: ["Python", "NumPy", "Pandas", "scikit-learn"],
    achievements: [
      "Implemented linear regression models with up to 84% accuracy",
      "Worked on predictive challenges using Python and SciKit-Learn",
    ],
  },
];

export const projectsData: Project[] = [
  {
    id: "proj-001",
    title: "Multi-tier Recommendation Engine for IBM Watson Platform",
    description:
      "Three-tier recommendation engine with knowledge-based, collaborative filtering, and content-based recommendations.",
    image: "https://via.placeholder.com/300x200?text=Recommendation+Engine",
    technologies: ["SVD", "KMeans", "Similarity Search", "IBM Watson"],
    links: {
      github: "TOD",
      live: "TOD",
    },
    highlights: [
      "Optimized performance using user interaction and activity signals",
      "Improved recommendation precision across different users",
      "Reduced hallucination in generated recommendations",
    ],
    startDate: "TOD",
    endDate: "TOD",
  },
  {
    id: "proj-002",
    title: "Real Estate AI Agent",
    description:
      "RAG pipeline for personalized property listing recommendations using OpenAI, LangChain, and ChromaDB.",
    image: "https://via.placeholder.com/300x200?text=Real+Estate+AI",
    technologies: ["OpenAI API", "LangChain", "ChromaDB", "Vector Search"],
    links: {
      github: "TOD",
      live: "TOD",
    },
    highlights: [
      "Built a personalized recommendation workflow",
      "Added customized parametric filtration",
      "Integrated vector search into the generative AI pipeline",
    ],
    startDate: "TOD",
    endDate: "TOD",
  },
  {
    id: "proj-003",
    title: "Voice Controlled AI Robotic Assistant",
    description:
      "Graduation project combining embedded firmware, computer vision, robotics, and machine learning.",
    image: "https://via.placeholder.com/300x200?text=AI+Robotic+Assistant",
    technologies: ["C++", "FSM", "FreeCAD", "ESP32", "Edge Impulse"],
    links: {
      github: "TOD",
      live: "TOD",
    },
    highlights: [
      "Developed memory-efficient firmware and control algorithms",
      "Trained a computer vision model for ESP32-Wifi-CAM module",
      "Designed a 3D CAD model and handcrafted physical chassis",
    ],
    startDate: "TOD",
    endDate: "TOD",
  },
  {
    id: "proj-004",
    title: "Opinion Trading Platform",
    description:
      "Real-time order book matching engine and platform profit maximization logic built with an agentic AI pipeline.",
    image: "https://via.placeholder.com/300x200?text=Opinion+Trading+Platform",
    technologies: ["React", "Material UI", "Node.js", "Redis", "MongoDB"],
    links: {
      github: "TOD",
      live: "TOD",
    },
    highlights: [
      "Built the matching engine and trading workflow",
      "Used Redis and MongoDB for backend state",
      "Implemented the frontend with React and Material UI",
    ],
    startDate: "TOD",
    endDate: "TOD",
  },
];

export const skillsData: SkillCategory[] = [
  {
    id: "skills-001",
    category: "Programming Languages",
    skills: [
      {
        id: "skill-001",
        name: "C++",
        icon: "Code",
        level: "expert",
      },
      {
        id: "skill-002",
        name: "Python",
        icon: "Code",
        level: "advanced",
      },
      {
        id: "skill-003",
        name: "JavaScript",
        icon: "Code",
        level: "advanced",
      },
      {
        id: "skill-004",
        name: "C",
        icon: "Code",
        level: "expert",
      },
    ],
  },
  {
    id: "skills-002",
    category: "AI / ML Frameworks",
    skills: [
      {
        id: "skill-005",
        name: "Machine Learning",
        icon: "Brain",
        level: "advanced",
      },
      {
        id: "skill-006",
        name: "Deep Learning",
        icon: "Brain",
        level: "advanced",
      },
      {
        id: "skill-007",
        name: "NLP",
        icon: "Brain",
        level: "intermediate",
      },
      {
        id: "skill-008",
        name: "Computer Vision",
        icon: "Brain",
        level: "advanced",
      },
    ],
  },
  {
    id: "skills-003",
    category: "Frameworks & Libraries",
    skills: [
      {
        id: "skill-009",
        name: "scikit-learn",
        icon: "Package",
        level: "advanced",
      },
      {
        id: "skill-010",
        name: "TensorFlow",
        icon: "Package",
        level: "advanced",
      },
      {
        id: "skill-011",
        name: "PyTorch",
        icon: "Package",
        level: "advanced",
      },
      {
        id: "skill-012",
        name: "LangChain / LangGraph",
        icon: "Package",
        level: "intermediate",
      },
    ],
  },
  {
    id: "skills-004",
    category: "Databases & Infra",
    skills: [
      {
        id: "skill-013",
        name: "SQL",
        icon: "Database",
        level: "advanced",
      },
      {
        id: "skill-014",
        name: "MongoDB",
        icon: "Database",
        level: "intermediate",
      },
      {
        id: "skill-015",
        name: "ChromaDB / PineCone",
        icon: "Database",
        level: "intermediate",
      },
      {
        id: "skill-016",
        name: "Docker / Kubernetes",
        icon: "Box",
        level: "intermediate",
      },
    ],
  },
  {
    id: "skills-005",
    category: "DevOps & Automation",
    skills: [
      {
        id: "skill-017",
        name: "Git",
        icon: "GitBranch",
        level: "advanced",
      },
      {
        id: "skill-018",
        name: "CI/CD",
        icon: "Zap",
        level: "intermediate",
      },
      {
        id: "skill-019",
        name: "AWS",
        icon: "Cloud",
        level: "intermediate",
      },
      {
        id: "skill-020",
        name: "Jenkins",
        icon: "Cog",
        level: "intermediate",
      },
    ],
  },
];

export const certificationsData: Certification[] = [
  {
    id: "cert-001",
    title: "AI/ML Nano Degree",
    issuer: "Udacity by Accenture",
    issueDate: "TOD",
    image: "https://via.placeholder.com/200x150?text=AI%2FML+Nano+Degree",
    credentialUrl: "TOD",
    description: "AI and machine learning nano degree certification.",
  },
  {
    id: "cert-002",
    title: "Optimization Theory and Algorithms",
    issuer: "IIT Madras",
    issueDate: "TOD",
    image: "https://via.placeholder.com/200x150?text=Optimization+Theory",
    credentialUrl: "TOD",
    description: "Completed with A Grade.",
  },
  {
    id: "cert-003",
    title: "Fuzzy Logic, System and Application",
    issuer: "IIT Kanpur",
    issueDate: "TOD",
    image: "https://via.placeholder.com/200x150?text=Fuzzy+Logic",
    credentialUrl: "TOD",
    description: "Completed with A+ Grade.",
  },
  {
    id: "cert-004",
    title: "Engineering Project Grant",
    issuer: "Council Of Science and Technology (CSTUP), UP Govt. India",
    issueDate: "TOD",
    image: "https://via.placeholder.com/200x150?text=Project+Grant",
    credentialUrl: "TOD",
    description: "Selected for engineering project grant.",
  },
];
