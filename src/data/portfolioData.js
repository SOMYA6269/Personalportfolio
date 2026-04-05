import {
  BadgeCheck,
  Brain,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Database,
  FileBadge2,
  Github,
  Layers3,
  LayoutPanelTop,
  Lightbulb,
  Mail,
  ShieldCheck,
  Wrench,
} from "lucide-react";

export const skills = [
  {
    category: "Backend",
    icon: Database,
    items: ["Python", "Django", "FastAPI", "REST APIs", "PostgreSQL", "MySQL"],
  },
  {
    category: "Frontend",
    icon: LayoutPanelTop,
    items: ["React", "JavaScript", "Tailwind CSS", "Responsive UI", "Component Design"],
  },
  {
    category: "AI",
    icon: BrainCircuit,
    items: ["AI Workflows", "Prompt Design", "Automation", "Product Prototyping"],
  },
  {
    category: "Core CS",
    icon: Code2,
    items: ["DSA", "OOP", "DBMS", "OS", "Computer Networks"],
  },
  {
    category: "Tools",
    icon: Wrench,
    items: ["Git", "GitHub", "Postman", "VS Code", "Figma", "Salesforce"],
  },
];

export const projects = [
  {
    title: "Papyr Story",
    description:
      "A printing platform designed to streamline custom print orders, user flows, and backend handling for a smoother digital-to-print experience.",
    stack: ["React", "Tailwind CSS", "Python", "REST API"],
    github: "https://github.com/SOMYA6269",
    live: "https://github.com/SOMYA6269",
    icon: BriefcaseBusiness,
    accent: "from-accent-purple/40 via-accent-blue/30 to-accent-orange/20",
  },
  {
    title: "ERP Drag & Drop System",
    description:
      "A workflow-focused ERP interface featuring drag-and-drop interactions to simplify module organization, process mapping, and operational visibility.",
    stack: ["React", "JavaScript", "Tailwind CSS", "UI Logic"],
    github: "https://github.com/SOMYA6269",
    live: "https://github.com/SOMYA6269",
    icon: LayoutPanelTop,
    accent: "from-accent-blue/40 via-sky-400/20 to-accent-purple/20",
  },
  {
    title: "AI Sales Copilot",
    description:
      "An AI-assisted sales companion concept focused on smart assistance, conversation support, and productivity improvements for modern sales teams.",
    stack: ["Python", "AI", "Automation", "Prompt Design"],
    github: "https://github.com/SOMYA6269",
    live: "https://github.com/SOMYA6269",
    icon: Brain,
    accent: "from-accent-orange/40 via-accent-purple/20 to-accent-blue/20",
  },
];

export const experience = [
  {
    role: "Cyber Instant Internship",
    company: "Cyber Instant",
    period: "2024",
    description:
      "Contributed during internship work by strengthening technical foundations, learning industry workflows, and applying problem-solving skills in a practical environment.",
  },
];

export const certifications = [
  {
    title: "Salesforce AI Associate",
    issuer: "Salesforce Trailhead",
    icon: BadgeCheck,
  },
  {
    title: "Salesforce Admin Modules",
    issuer: "Salesforce Trailhead",
    icon: FileBadge2,
  },
  {
    title: "Salesforce Apex Basics",
    issuer: "Salesforce Trailhead",
    icon: ShieldCheck,
  },
  {
    title: "CRM & Platform Foundations",
    issuer: "Salesforce Trailhead",
    icon: Lightbulb,
  },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/SOMYA6269", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/somya-modi-793072266", icon: Layers3 },
  { label: "Email", href: "mailto:modisomy62@gmail.com", icon: Mail },
];
