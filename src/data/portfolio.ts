export interface NavLink {
  label: string;
  href: string;
  id: string;
}

export interface StatItem {
  id: string;
  value: string;
  numericTarget?: number;
  suffix?: string;
  label: string;
  icon: "trophy" | "layers" | "cpu" | "code";
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: "code" | "chart" | "brain" | "database" | "settings";
  skills: string[];
}

export interface ProjectItem {
  id: string;
  featured?: boolean;
  title: string;
  description: string;
  technologies: string[];
  visualType: "hospital" | "fraud" | "coldchain";
  /** Leave empty until verified live/repo URLs are provided */
  liveUrl?: string;
  repoUrl?: string;
  overview: string;
  highlights: string[];
  placeholderNotice: string;
}

export interface AchievementItem {
  id: string;
  icon: "trophy" | "award" | "code";
  title: string;
  subtitle: string;
  meta?: string;
  isPlaceholder?: boolean;
}

export const PORTFOLIO_DATA = {
  brand: {
    monogram: "RK",
    fullName: "Richa Kumari",
    positioning: "Data Scientist | ML Engineer | Problem Solver",
    eyebrow: "DATA × AI/ML × ENGINEERING",
    location: "Nagpur, Maharashtra, India",
    resumePath: "/Richa_Kumari_Resume.pdf",
  },

  navLinks: [
    { label: "Home", href: "#home", id: "home" },
    { label: "About", href: "#about", id: "about" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Contact", href: "#contact", id: "contact" },
  ] as NavLink[],

  hero: {
    greeting: "Hi, I'm",
    name: "Richa Kumari",
    subheadLead: "Turning complex data into",
    subheadAccent: "meaningful decisions.",
    description:
      "B.Tech student and aspiring Data Scientist & AI Developer building data-driven, real-world solutions using ML, analytics and scalable applications.",
    primaryCta: "View Projects",
    secondaryCta: "Download Resume",
  },

  stats: [
    {
      id: "hackathons",
      value: "5+",
      numericTarget: 5,
      suffix: "+",
      label: "Hackathons",
      icon: "trophy",
    },
    {
      id: "projects",
      value: "3+",
      numericTarget: 3,
      suffix: "+",
      label: "End-to-End Projects",
      icon: "layers",
    },
    {
      id: "aiml",
      value: "AI / ML",
      label: "Focused",
      icon: "cpu",
    },
    {
      id: "python",
      value: "Python",
      label: "Driven",
      icon: "code",
    },
  ] as StatItem[],

  about: {
    heading: "About Me",
    description:
      "I'm a B.Tech student and an aspiring Data Scientist & AI developer, passionate about turning real-world data into actionable insights and intelligent solutions. I enjoy working on end-to-end projects — from data processing and modeling to building scalable applications and dashboards.",
    location: "Nagpur, Maharashtra, India",
  },

  education: {
    heading: "Education",
    degree: "B.Tech in Engineering",
    institution: "Swaminarayan Siddhanta Institute of Technology (SSIT), Nagpur",
    university: "Affiliated to DBATU",
    startYear: "Sept 2025",
    expectedYear: "July 2029",
    cgpa: "7.8",
    courseworkSummary: "DSA, OOP, DBMS, Discrete Mathematics",
  },

  skills: {
    heading: "Technical Skills",
    categories: [
      {
        id: "programming",
        title: "Programming & Querying",
        icon: "code",
        skills: ["Python", "SQL"],
      },
      {
        id: "analysis",
        title: "Data Analysis & Visualization",
        icon: "chart",
        skills: ["Pandas", "NumPy", "Power BI", "Tableau", "Matplotlib", "Seaborn"],
      },
      {
        id: "ml",
        title: "Machine Learning & Deep Learning",
        icon: "brain",
        skills: ["scikit-learn", "TensorFlow", "PyTorch", "Predictive Modeling"],
      },
      {
        id: "data-cloud",
        title: "Databases & Cloud",
        icon: "database",
        skills: ["PostgreSQL", "MySQL", "BigQuery", "GCP", "AWS"],
      },
      {
        id: "backend",
        title: "Backend & Dev Tools",
        icon: "settings",
        skills: ["FastAPI", "Flask", "REST APIs", "Git", "GitHub"],
      },
    ] as SkillCategory[],
  },

  projects: {
    heading: "Featured Projects",
    viewAllLabel: "View All Projects",
    items: [
      {
        id: "er-bed-turnover",
        featured: true,
        title: "ER Bed-Turnover & Hospital Diversion Predictor",
        description:
          "Predicts bed turnover and diversion risk from ER data to support hospital operations and patient routing.",
        technologies: ["Python", "Pandas", "Scikit-learn", "FastAPI", "PostgreSQL"],
        visualType: "hospital",
        liveUrl: "",
        repoUrl: "",
        overview:
          "Predicts bed turnover and diversion risk from ER data to support hospital operations and patient routing.",
        highlights: [
          "Data processing and feature engineering pipeline built with Python and Pandas.",
          "Predictive modeling for bed turnover and diversion risk using Scikit-learn.",
          "API serving layer via FastAPI backed by PostgreSQL storage.",
        ],
        placeholderNotice:
          "Live demo URL, repository link, and verified benchmark metrics can be added in src/data/portfolio.ts.",
      },
      {
        id: "mule-account-upi",
        title: "Mule-Account & UPI Velocity Fraud Graph",
        description:
          "Detects mule-account patterns using graph analytics on UPI transactions.",
        technologies: ["Python", "SQL", "BigQuery", "PyTorch", "Matplotlib"],
        visualType: "fraud",
        liveUrl: "",
        repoUrl: "",
        overview:
          "Detects mule-account patterns using graph analytics on UPI transactions.",
        highlights: [
          "Graph-based analysis of account relationships and transaction velocity.",
          "Structured querying and aggregation using SQL and BigQuery.",
          "Modeling and visual pattern exploration powered by PyTorch and Matplotlib.",
        ],
        placeholderNotice:
          "Live demo URL, repository link, and verified evaluation results can be added in src/data/portfolio.ts.",
      },
      {
        id: "cold-chain-optimizer",
        title: "Perishable Produce Spoilage & Cold-Chain Route Optimizer",
        description:
          "Predicts spoilage risk and optimizes delivery routes for perishable goods.",
        technologies: ["Python", "SciPy", "MySQL", "Power BI", "Flask"],
        visualType: "coldchain",
        liveUrl: "",
        repoUrl: "",
        overview:
          "Predicts spoilage risk and optimizes delivery routes for perishable goods.",
        highlights: [
          "Mathematical route optimization built with Python and SciPy.",
          "Data persistence in MySQL paired with Power BI monitoring dashboards.",
          "Web service integration delivered through Flask.",
        ],
        placeholderNotice:
          "Live demo URL, repository link, and verified optimization results can be added in src/data/portfolio.ts.",
      },
    ] as ProjectItem[],
  },

  achievements: {
    heading: "Experience & Achievements",
    items: [
      {
        id: "hackathons-count",
        icon: "trophy",
        title: "5+",
        subtitle: "Hackathons Participated",
      },
      {
        id: "opensource-cert",
        icon: "code",
        title: "Open-source / Certification",
        subtitle: "(e.g., Google Cloud, Microsoft)",
        meta: "Year",
        isPlaceholder: true,
      },
    ] as AchievementItem[],
  },

  coursework: {
    heading: "Relevant Coursework",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Discrete Mathematics",
    ],
  },

  contactCta: {
    headlineLead: "Let's Build",
    headlineSub: "Something",
    headlineAccent: "Meaningful.",
    description:
      "Have an idea, opportunity, or a problem to solve? I'd love to collaborate.",
    ctaLabel: "Get in Touch",
  },

  /** Replace empty social URLs with verified profile links in one place */
  social: {
    linkedin: {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/richa-kumari-04676a397/",
      placeholderLabel: "Add LinkedIn URL in src/data/portfolio.ts",
    },
    github: {
      label: "GitHub",
      url: "",
      placeholderLabel: "Add GitHub URL in src/data/portfolio.ts",
    },
    email: {
      label: "Email",
      address: "",
      placeholderLabel: "Add email address in src/data/portfolio.ts",
    },
  },
} as const;
