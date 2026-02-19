type HowItWork = {
  icon: string,
  title: string,
  description: string
}

type PackagesCovered = {
  name: string;
  technology: string;
  description: string;
  available: boolean;
  route: string;
};

type OurApproach = {
  id: number;
  title: string;
  description: string;
};

type Packages = {
  name: string;
  category: string;
  description: string;
  difficulty: string;
  ready: boolean;
};

type Category = {
  id: string;
  label: string;
};


export const howItWorks: HowItWork[] = [
  {
    icon: "🔍",
    title: "Under the Hood",
    description:
      " We open up each package and show you exactly what's happening — step by step, in plain English. No mystery, no hand-waving.",
  },
  {
    icon: "🧠",
    title: "Real Life Analogies",
    description:
      "Every concept is connected to something you already understand before the code ever appears. Because 'aha moments' shouldn't require a PhD.",
  },
  {
    icon: "👨‍💻",
    title: "Code Walkthroughs",
    description:
      " Clean, annotated examples that trace exactly what's happening line by line. See the package from the inside out.",
  },
];


export const packagesCovered: PackagesCovered[] = [
  {
    name: "Bcrypt",
    technology: "security",
    description: "Hash passwords securely with salt rounds",
    available: true,
    route: "/bcrypt",
  },
  {
    name: "dotenv",
    technology: "config",
    description: "Load environment variables from .env files",
    available: false,
    route: "",
  },
  {
    name: "axios",
    technology: "http",
    description: "Promise-based HTTP client for browser and Node",
    available: false,
    route: "",
  },
  {
    name: "cors",
    technology: "middleware",
    description: "Enable Cross-Origin Resource Sharing in Express",
    available: false,
    route: "",
  },
  {
    name: "jsonwebtoken",
    technology: "auth",
    description: "Sign and verify JSON Web Tokens for auth",
    available: false,
    route: "",
  },
];

export const ourApproach: OurApproach[] = [
  {
    id: 1,
    title: "No jargon for jargon's sake",
    description: "If a word doesn't help you understand, we don't use it.",
  },
  {
    id: 2,
    title: "Analogies first, code second",
    description: "The concept has to make sense before the syntax does.",
  },
  {
    id: 3,
    title: "Built for beginners",
    description:
      "Not dumbed down — just explained properly. There's a difference.",
  },
  {
    id: 4,
    title: "Honest about complexity",
    description:
      "Some things are genuinely tricky. We say so, then explain them anyway.",
  },
];


export const PACKAGES: Packages[] = [
  {
    name: "bcrypt",
    category: "security",
    description: "Hash passwords securely with salt rounds",
    difficulty: "beginner",
    ready: true,
  },
  {
    name: "jsonwebtoken",
    category: "security",
    description: "Sign and verify JSON Web Tokens for auth",
    difficulty: "beginner",
    ready: false,
  },
  {
    name: "axios",
    category: "http",
    description: "Promise-based HTTP client for browser and Node",
    difficulty: "beginner",
    ready: false,
  },
  {
    name: "dotenv",
    category: "config",
    description: "Load environment variables from .env files",
    difficulty: "beginner",
    ready: false,
  },
  {
    name: "cors",
    category: "middleware",
    description: "Enable Cross-Origin Resource Sharing in Express",
    difficulty: "beginner",
    ready: false,
  },
  {
    name: "mongoose",
    category: "database",
    description: "MongoDB object modeling for Node.js",
    difficulty: "intermediate",
    ready: false,
  },
  {
    name: "helmet",
    category: "middleware",
    description: "Secure Express apps with HTTP headers",
    difficulty: "beginner",
    ready: false,
  },
  {
    name: "multer",
    category: "files",
    description: "Handle multipart/form-data file uploads",
    difficulty: "intermediate",
    ready: false,
  },
  {
    name: "express-validator",
    category: "middleware",
    description: "Validate and sanitize request data",
    difficulty: "beginner",
    ready: false,
  },
  {
    name: "node-fetch",
    category: "http",
    description: "Fetch API for Node.js",
    difficulty: "beginner",
    ready: false,
  },
  {
    name: "passport",
    category: "security",
    description: "Authentication middleware with 500+ strategies",
    difficulty: "intermediate",
    ready: false,
  },
  {
    name: "winston",
    category: "logging",
    description: "Versatile logging library for Node.js",
    difficulty: "intermediate",
    ready: false,
  },
];

export const CATEGORIES: Category[] = [
  { id: "all", label: "All Packages" },
  { id: "security", label: "Security" },
  { id: "http", label: "HTTP" },
  { id: "database", label: "Database" },
  { id: "middleware", label: "Middleware" },
  { id: "config", label: "Config" },
  { id: "files", label: "Files" },
  { id: "logging", label: "Logging" },
];