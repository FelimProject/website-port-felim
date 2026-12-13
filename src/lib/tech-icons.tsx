import {
  Atom,
  Bot,
  Boxes,
  Code,
  Coffee,
  Container,
  Database,
  FileCode,
  FileJson,
  GitBranch,
  Layers,
  Leaf,
  Package,
  Rocket,
  Search,
  Server,
  Sparkles,
  TextCursorInput,
  Waves,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type TechIcon = {
  icon: LucideIcon;
  color: string;
};

export const techIcons: Record<string, TechIcon> = {
  "HTML5 & CSS3": { icon: Code, color: "#e34f26" },
  "JavaScript (ES2023)": { icon: FileJson, color: "#f7df1e" },
  TypeScript: { icon: FileCode, color: "#3178c6" },
  React: { icon: Atom, color: "#61dafb" },
  "Next.js": { icon: Zap, color: "#94a3b8" },
  "Tailwind CSS": { icon: Waves, color: "#38bdf8" },
  Java: { icon: Coffee, color: "#f89820" },
  "Spring Boot": { icon: Leaf, color: "#6db33f" },
  Quarkus: { icon: Rocket, color: "#4695eb" },
  "REST API": { icon: Server, color: "#0ea5e4" },
  Docker: { icon: Container, color: "#2496ed" },
  "Docker Compose": { icon: Boxes, color: "#2496ed" },
  "Maven & Gradle": { icon: Package, color: "#a78bfa" },
  "Git & GitHub": { icon: GitBranch, color: "#f05033" },
  "Claude Code": { icon: Sparkles, color: "#d97757" },
  "Prompt Engineering": { icon: TextCursorInput, color: "#10a37f" },
  "LLM & ChatGPT APIs": { icon: Bot, color: "#10a37f" },
  "Retrieval-Augmented Generation": { icon: Search, color: "#10a37f" },
  "Vector Databases": { icon: Database, color: "#10a37f" },
  "AI Agents & Tools": { icon: Workflow, color: "#10a37f" },
  PostgreSQL: { icon: Database, color: "#336791" },
  "Redux Toolkit": { icon: Layers, color: "#764abc" },
};
