import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Github,
  Linkedin,
  Mail,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: { name: string; level: number }[];
};

export const profile = {
  name: "Sourav Chauhan",
  title: "Full Stack Developer",
  headline: "Full Stack Developer | Laravel | React.js | Next.js | Node.js | AWS",
  tagline: "Building scalable web applications with modern technologies and cloud infrastructure.",
  intro:
    "Experienced backend engineer transitioning into modern Full Stack development with expertise in scalable applications, cloud deployment, and AI integrations.",
  email: "hello@souravchauhan.dev",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  resume: "/resume.pdf"
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Blogs", href: "#blogs" },
  { label: "AWS", href: "#aws" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" }
];

export const stats = [
  { label: "Years Experience", value: "5+" },
  { label: "Core Skills", value: "25+" },
  { label: "Project Areas", value: "4" },
  { label: "Cloud Deployments", value: "AWS" }
];

export const aboutHighlights = [
  "5+ years of Laravel and PHP delivery experience",
  "Backend architecture, authentication, APIs, and workflow systems",
  "Database design, query optimization, and application maintenance",
  "AWS EC2 deployment, Linux, PM2, Nginx, SSL, and domain mapping",
  "Growing modern frontend depth with React.js, Next.js, and TypeScript",
  "Future focus on SaaS products and AI-powered applications"
];

export const timeline = [
  {
    year: "Foundation",
    title: "Laravel and PHP Engineering",
    description: "Built reliable backend systems, APIs, dashboards, and business workflows."
  },
  {
    year: "Growth",
    title: "Enterprise and Government Projects",
    description: "Handled complex requirements, maintenance, database performance, and integrations."
  },
  {
    year: "Cloud",
    title: "Deployment and Server Ownership",
    description: "Managed Linux servers, EC2 deployments, Nginx, SSL, PM2, and domain mapping."
  },
  {
    year: "Now",
    title: "Modern Full Stack Development",
    description: "Expanding into React, Next.js, Node.js, TypeScript, AWS, and AI integrations."
  }
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    icon: Code2,
    skills: [
      { name: "HTML", level: 92 },
      { name: "CSS", level: 88 },
      { name: "Tailwind CSS", level: 84 },
      { name: "JavaScript", level: 86 },
      { name: "TypeScript", level: 72 },
      { name: "React.js", level: 78 },
      { name: "Next.js", level: 74 }
    ]
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "PHP", level: 92 },
      { name: "Laravel", level: 94 },
      { name: "Node.js", level: 72 },
      { name: "Express.js", level: 68 },
      { name: "REST APIs", level: 90 }
    ]
  },
  {
    title: "Databases",
    icon: Database,
    skills: [
      { name: "MySQL", level: 88 },
      { name: "MongoDB", level: 62 }
    ]
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: [
      { name: "AWS EC2", level: 78 },
      { name: "Linux", level: 76 },
      { name: "PM2", level: 78 },
      { name: "Nginx", level: 76 },
      { name: "Domain Mapping", level: 80 },
      { name: "SSL Configuration", level: 78 },
      { name: "Git", level: 86 },
      { name: "GitHub", level: 84 }
    ]
  },
  {
    title: "AI & Productivity",
    icon: BrainCircuit,
    skills: [
      { name: "ChatGPT", level: 86 },
      { name: "OpenAI API", level: 66 },
      { name: "AI Integration", level: 68 }
    ]
  }
];

export const responsibilities = [
  "Building enterprise web applications",
  "Laravel backend development",
  "Database optimization",
  "API development",
  "Workflow automation",
  "Application maintenance",
  "Deployment and server management"
];

export const projects = [
  {
    title: "Food Ordering App",
    status: "Live Case Study",
    description: "Responsive restaurant ordering experience with listings, cart flows, filters, and product browsing.",
    features: [
      "Restaurant listing",
      "Restaurant details page",
      "Product listing",
      "Add and remove from cart",
      "Empty cart state",
      "Filters",
      "Responsive UI"
    ],
    tech: ["React.js", "Redux", "Tailwind CSS"],
    github: "https://github.com/",
    live: "https://example.com"
  },
  {
    title: "Portfolio Website",
    status: "Production Ready",
    description: "Modern portfolio built to communicate senior engineering depth and current full stack direction.",
    features: ["App Router", "SEO metadata", "Dark mode", "Reusable components", "Responsive layout"],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "AWS"],
    github: "https://github.com/",
    live: "https://example.com"
  },
  {
    title: "School Management SaaS",
    status: "Coming Soon",
    description: "Multi-module SaaS concept for school operations, reporting, attendance, fee tracking, and dashboards.",
    features: ["Student management", "Attendance", "Fees", "Dashboard", "Reports"],
    tech: ["Next.js", "Node.js", "MySQL"],
    github: "https://github.com/",
    live: "https://example.com"
  },
  {
    title: "AI Integrated Application",
    status: "Coming Soon",
    description: "AI-enabled product direction focused on chat assistance, report generation, and smarter search.",
    features: ["AI chatbot", "Report generation", "Smart search"],
    tech: ["Next.js", "Node.js", "OpenAI API"],
    github: "https://github.com/",
    live: "https://example.com"
  }
];

export const awsCapabilities = [
  { label: "EC2 deployment", icon: Cloud },
  { label: "React deployment", icon: Code2 },
  { label: "Node.js deployment", icon: Server },
  { label: "Domain mapping", icon: Workflow },
  { label: "PM2", icon: Terminal },
  { label: "Nginx", icon: ShieldCheck },
  { label: "SSL setup", icon: ShieldCheck },
  { label: "Linux server management", icon: Terminal }
];

export const journey = [
  {
    title: "Completed",
    icon: ShieldCheck,
    items: ["Laravel", "MySQL", "Git", "React Basics", "AWS Deployment"]
  },
  {
    title: "Currently Learning",
    icon: Sparkles,
    items: ["Next.js", "TypeScript", "Node.js", "MongoDB"]
  },
  {
    title: "Future Goals",
    icon: BrainCircuit,
    items: ["AI Integration", "Advanced AWS", "System Design", "Full Stack Architecture"]
  }
];

export const socialLinks = [
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail }
];
