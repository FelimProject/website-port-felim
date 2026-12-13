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
    demoUrl: "https://website-port-felim.vercel.app",
    repoUrl: "https://github.com/FelimProject/website-port-felim",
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

export type ExperienceDuties = {
  title?: string;
  items: string[];
};

export type ExperienceRole = {
  role: string;
  period: string;
  summary?: string[];
  quote?: string;
  duties?: ExperienceDuties;
};

export type Experience = {
  id: string;
  company: string;
  roles: ExperienceRole[];
};

export const experiences: Experience[] = [
  {
    id: "exp-1",
    company: "OnebyOne Logistical Pty Ltd.",
    roles: [
      {
        role: "Fullstack Engineer",
        period: "June 2026 - Present",
        summary: [
          "Since June 2026, my scope grew to fullstack work: turning UI/UX designs into responsive interfaces, refactoring legacy frontend code, and migrating the build tool from Webpack to Vite.",
          "I also adopted AI-assisted development with Claude Code, prompt engineering, and AI agents, while collaborating with backend engineers, System Analysts, and UI/UX designers to keep the frontend and backend integration smooth.",
        ],
        duties: {
          title: "Key Responsibilities for Additional Roles",
          items: [
            "Implementing frontend designs and interfaces from UI/UX designer guidelines.",
            "Refactoring legacy frontend code and migrating the build tool from Webpack to Vite.",
            "Developing reusable frontend components for better code consistency.",
            "Integrating frontend functionality with backend services and APIs.",
            "Collaborating with backend engineers and System Analysts on integration.",
            "Frontend debugging, troubleshooting, and bug fixing for stability and UX.",
            "Working with UI/UX designers to implement design specifications correctly.",
            "Using Claude Code for code analysis, implementation, debugging, and refactoring.",
            "Applying prompt engineering to communicate requirements to AI assistants.",
            "Using AI agents to support coding and problem-solving tasks.",
          ],
        },
      },
      {
        role: "Backend Engineer",
        period: "July 2025 - June 2026",
        summary: [
          "Built internal dashboard interfaces with Next.js and Tailwind CSS, cutting page load times by up to 40%.",
          "Worked as a Backend Engineer, implementing backend functionality based on system analysis and business requirements, and actively collaborated with stakeholders - including System Analysts and clients - to understand application workflows, business processes, and product requirements. This experience strengthened my understanding that software engineering involves more than writing code: effective communication and collaboration are equally important, especially in the AI-driven era, where understanding problems, translating requirements, and delivering the right solutions are essential skills.",
        ],
        duties: {
          title: "Key Responsibilities",
          items: [
            "Implemented backend functionality based on technical specifications and requirements provided by System Analysts.",
            "Collaborated with System Analysts, clients, and other stakeholders to understand application workflows and business requirements.",
            "Identified, investigated, and resolved backend issues, bugs, and inconsistencies in application workflows.",
            "Provided technical support during User Acceptance Testing (UAT), including monitoring, troubleshooting, and resolving issues directly through the server environment.",
            "Participated in client communication and coordinated with stakeholders to address product-related concerns and requirements.",
            "Performed application maintenance and ongoing backend support to maintain system stability and reliability.",
            "Assisted in troubleshooting production issues and implementing necessary backend improvements.",
          ],
        },
      },
    ],
  },
  {
    id: "exp-2",
    company: "Bizzman Digital Pte Ltd.",
    roles: [
      {
        role: "System Developer",
        period: "April 2025 - July 2025",
        summary: [
          "Using Java and JavaScript, I developed and maintained enterprise applications at Bizzman Pte. Ltd. My responsibilities included deploying applications using Apache Tomcat; providing production support, troubleshooting, and resolving user requests. I communicated with users and my development team members in English to discuss application requirements and implement improvements.",
        ],
        duties: {
          title: "Key Responsibilities",
          items: [
            "Developed and maintained applications using Java and JavaScript.",
            "Deployed Java Servlet applications using Apache Tomcat.",
            "Provided post-go-live support, bug fixing, and troubleshooting.",
            "Handled user requests and implemented system enhancements.",
            "Communicated with users and team members in English.",
          ],
        },
      },
    ],
  },
  {
    id: "exp-3",
    company: "PT. Bima Digital",
    roles: [
      {
        role: "Fullstack Engineer (Internship)",
        period: "Jan 2025 - Jun 2025",
        summary: ["Intern for Front-End Developer - Bima Digital Internship"],
        quote:
          "Working in a team to build a project in HTML, CSS, JavaScript, and Next.js. Actively worked with my team to design user interfaces, reached design agreements, and coordinated the implementation process. Actively took part in UI/UX design discussion and frontend development as well as coordinated work and communication processes among team members.",
        duties: {
          title: "Duties",
          items: [
            "Designed user interfaces in HTML, CSS, JavaScript, and Next.js.",
            "Actively collaborated with my team in creating design agreements.",
            "Participated in the UI/UX design discussion to create design expectations.",
            "Coordinated tasks among frontend team members.",
            "Guaranteed seamless integration of the frontend parts according to the design agreements.",
          ],
        },
      },
    ],
  },
  {
    id: "exp-4",
    company: "PT. Insoft Asia Technology",
    roles: [
      {
        role: "Fullstack Engineer",
        period: "Jun 2024 - Jan 2025",
        summary: [
          "Worked as a Fullstack Engineer, responsible for developing backend services and frontend interfaces using Laravel, React.js, TypeScript, and Ionic Framework. Focused on implementing business logic, RESTful APIs, and responsive mobile-first interfaces while applying Clean Architecture principles and software development best practices to ensure maintainable and scalable applications.",
        ],
        duties: {
          items: [
            "Developed backend business logic using Laravel, including database management, RESTful API development, user authentication, authorization, and third-party service integrations.",
            "Implemented mobile application interfaces using React.js, TypeScript, and Ionic Framework based on client-provided designs, ensuring responsive and mobile-first user experiences.",
            "Applied Clean Architecture principles and Laravel development best practices to maintain scalable and maintainable code.",
          ],
        },
      },
    ],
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
