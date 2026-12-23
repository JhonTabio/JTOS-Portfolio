export const profile = {
  name: "Jhon Tabio",
  role: "Software Engineer",
  focus: "Backend development · Systems & infrastructure · Automation",
  summary: "I build software and infrastructure that make complex technical workflows more reliable, secure, and efficient",
  education: "B.S. Computer Science, Minor in Mathematics — University of Central Florida (2025)",
  github: "https://github.com/JhonTabio",
  email: "JhonTabioCS@gmail.com",
  linkedin: "https://www.linkedin.com/in/jhontabio",
  resume: "",
  portrait: "/me.jpg",
  cli: "/cli",
  gui: "/gui"
};

export const portraitAnimation = {
  vertical: "top-to-bottom" as "top-to-bottom" | "bottom-to-top",
  horizontal: "left-to-right" as "left-to-right" | "right-to-left",
  typingMs: 1600,
  holdMs: 300,
  fadeMs: 650
};

export type Achievement = { label: string; text: string };
export type Experience = {
  company: string;
  role: string;
  period: string;
  backend: Achievement[];
  infrastructure: Achievement[];
  shared?: Achievement[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "University of Central Florida — HYSES Lab",
    role: "Software Engineer",
    period: "Jul 2025 – Aug 2026",
    backend: [
      { label: "Authorization", text: "Developed a PHP software distribution service with single-use, expiring download grants and audit logging" },
      { label: "Concurrency", text: "Implemented concurrency-safe authorization using advisory locks and atomic conditional updates" },
      { label: "Testing", text: "Reduced regression testing runtime by 75% across four simulation models with a multithreaded framework" },
      { label: "Automation", text: "Built Python event-driven orchestration for simulation workflows" }
    ],
    infrastructure: [
      { label: "Linux & web servers", text: "Administered private Ubuntu infrastructure and Apache HTTPS services for repositories, documentation and software releases" },
      { label: "Deployment", text: "Automated software delivery using Git hooks and SSH-hosted repositories" },
      { label: "Access control", text: "Provisioned Linux accounts with least-privilege access and maintained secure distribution infrastructure" }
    ],
    shared: [
      { label: "Engineering coordination", text: "Tracked 500+ engineering tasks and coordinated priorities for a seven-engineer team" },
      { label: "Technical support", text: "Supported researchers and engineers with troubleshooting, documentation and training" }
    ],
    stack: ["Linux", "Python", "PHP", "Git", "Apache", "Azure DevOps"]
  },
  {
    company: "Skyline Nav AI Inc",
    role: "Software Engineer",
    period: "Aug 2024 – Apr 2025",
    backend: [
      { label: "Image processing", text: "Developed an image processing algorithm achieving 97% identification accuracy" },
      { label: "REST APIs", text: "Developed APIs for structured AI inference delivery" },
      { label: "Data pipelines", text: "Built workflows for data collection, sanitization, image preprocessing and synthetic datasets" }
    ],
    infrastructure: [],
    shared: [{ label: "Engineering coordination", text: "Coordinated technical priorities and integration milestones within a six-engineer team" }],
    stack: ["Image processing", "REST APIs", "Data pipelines"]
  },
  {
    company: "SEEK Inc",
    role: "Information Technology Intern",
    period: "Feb 2021 – Aug 2022",
    backend: [],
    infrastructure: [
      { label: "Networking", text: "Connected facility laptops to a private network and troubleshot connectivity issues" },
      { label: "IT support", text: "Configured user accounts and applications and resolved computer issues" }
    ],
    shared: [{ label: "Web technologies", text: "Evaluated website improvements and identified minor errors" }],
    stack: ["IT support", "Networking", "Web technologies"]
  }
];

export const projects = [
  {
    name: "CRAFTS Website",
    slug: "crafts-website/",
    summary: "The official website for University of Central Florida's Hybrid Sustainable Energy Systems CRAFTS library",
    stack: ["Javascript", "PHP", "WordPress", "Plugins", "HTML/CSS"],
    url: "https://www.cecs.ucf.edu/crafts"
  },
  {
    name: "CommandBlock Language Server",
    slug: "commandblock-lsp/",
    summary: "Language server providing diagnostics, autocomplete, and syntax analysis for a custom command language",
    stack: ["Python", "LSP", "Parsing"],
    url: "https://github.com/JhonTabio/CBLS"
  },
  {
    name: "JTOS Portfolio",
    slug: "jtos-portfolio/",
    summary: "A simulated computing environment with a command interpreter, virtual filesystem, desktop window management, and live GitHub integration",
    stack: ["React", "TypeScript", "Vite"],
    url: "https://github.com/JhonTabio/JTOS-Portfolio"
  }
];
