export type NavTab = {
  id: string;
  label: string;
  href: string;
};

export const navTabs: NavTab[] = [
  { id: "profile", label: "Profile", href: "#profile" },
  { id: "about", label: "About Me", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const profile = {
  name: "Felim",
  role: "Web Developer",
  tagline: "Building websites that are fast, clean, and easy to use.",
  description:
    "Hi, I'm Felim. I'm a web developer focused on modern frontend work with React and Next.js. I love building interfaces that are interactive, accessible, and still light on performance.",
  location: "Indonesia",
  email: "felimlim1230@gmail.com",
  phone: "+62 821-8685-0322",
  avatar: "/profile.png",
  linkedin: "https://www.linkedin.com/in/felim-%E6%9E%97-9b9704276/",
  github: "https://github.com/",
  socials: [
    { label: "GitHub", href: "https://github.com/", icon: "code" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/felim-%E6%9E%97-9b9704276/",
      icon: "briefcase",
    },
    { label: "Email", href: "mailto:felimlim1230@gmail.com", icon: "mail" },
  ],
  quickFacts: [
    { label: "Based in", value: "Indonesia" },
    { label: "Focus", value: "Frontend & Java Backend" },
    { label: "Availability", value: "Open to new opportunities" },
    { label: "Open to work in", value: "Indonesia, Singapore & Malaysia" },
  ],
};

export type Skill = {
  name: string;
  level: number;
  category: "Frontend" | "Backend" | "Tools" | "AI";
};

export const skills: Skill[] = [
  { name: "HTML5 & CSS3", level: 95, category: "Frontend" },
  { name: "JavaScript (ES2023)", level: 88, category: "Frontend" },
  { name: "TypeScript", level: 90, category: "Frontend" },
  { name: "React", level: 92, category: "Frontend" },
  { name: "Next.js", level: 89, category: "Frontend" },
  { name: "Tailwind CSS", level: 94, category: "Frontend" },
  { name: "Java", level: 86, category: "Backend" },
  { name: "Spring Boot", level: 84, category: "Backend" },
  { name: "Quarkus", level: 78, category: "Backend" },
  { name: "REST API", level: 85, category: "Backend" },
  { name: "Docker", level: 82, category: "Tools" },
  { name: "Docker Compose", level: 78, category: "Tools" },
  { name: "Maven & Gradle", level: 80, category: "Tools" },
  { name: "Git & GitHub", level: 87, category: "Tools" },
  { name: "Claude Code", level: 85, category: "Tools" },
  { name: "Prompt Engineering", level: 90, category: "AI" },
  { name: "LLM & ChatGPT APIs", level: 82, category: "AI" },
  { name: "Retrieval-Augmented Generation", level: 74, category: "AI" },
  { name: "Vector Databases", level: 70, category: "AI" },
  { name: "AI Agents & Tools", level: 76, category: "AI" },
];

export type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  stack: string[];
  category: "Web App" | "Landing Page" | "E-Commerce";
  demoUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    id: "porto-felim",
    title: "Felim Portfolio Website",
    description:
      "A personal portfolio with a neon theme, an animated profile card, skill bars, and multi-tab project listings.",
    image: "/images/project-portfolio.svg",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    category: "Landing Page",
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    id: "tokoku",
    title: "Tokoku - E-Commerce",
    description:
      "An online store with a product catalogue, shopping cart, and a fully responsive checkout flow.",
    image: "/images/project-tokoku.svg",
    stack: ["Next.js", "Redux Toolkit", "REST API"],
    category: "E-Commerce",
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    id: "taskflow",
    title: "TaskFlow - Dashboard",
    description:
      "A task management app with a kanban board, filters, and real-time project statistics.",
    image: "/images/project-taskflow.svg",
    stack: ["Spring Boot", "PostgreSQL", "Docker"],
    category: "Web App",
    demoUrl: "#",
    repoUrl: "#",
  },
];

export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
};

export const experiences: Experience[] = [
  {
    id: "exp-1",
    role: "Frontend Developer",
    company: "Example Tech Co.",
    period: "2023 - Present",
    description:
      "Built internal dashboard interfaces with Next.js and Tailwind CSS, cutting page load times by up to 40%.",
  },
  {
    id: "exp-2",
    role: "Web Developer",
    company: "Freelance",
    period: "2022 - 2023",
    description:
      "Delivered more than 15 client websites, ranging from landing pages to full online stores with CMS support.",
  },
];

export const contactLinks = [
  {
    label: "Email",
    value: "felimlim1230@gmail.com",
    href: "mailto:felimlim1230@gmail.com",
  },
  { label: "Phone", value: "+62 821-8685-0322", href: "tel:+6282186850322" },
  {
    label: "LinkedIn",
    value: "Felim Lim",
    href: "https://www.linkedin.com/in/felim-%E6%9E%97-9b9704276/",
  },
  { label: "Location", value: "Indonesia", href: "#" },
];
