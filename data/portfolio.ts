import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Github,
  Globe2,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  Rocket,
  Sparkles,
  Terminal,
  Trophy
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: string[];
};

export type Project = {
  title: string;
  category: "AI" | "Web" | "Algorithms";
  description: string;
  stack: string[];
  github: string;
  live: string;
};

export type TimelineItem = {
  title: string;
  description: string;
  year: string;
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" }
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    icon: Code2,
    skills: ["Java", "Python", "C", "JavaScript"]
  },
  {
    title: "Frontend",
    icon: Globe2,
    skills: ["HTML", "CSS", "Tailwind CSS", "React", "Next.js"]
  },
  {
    title: "Tools",
    icon: Terminal,
    skills: ["Git", "GitHub", "VS Code", "Linux"]
  },
  {
    title: "Additional",
    icon: BrainCircuit,
    skills: ["Problem Solving", "Data Structures", "Algorithms", "AI Tools"]
  }
];

export const projects: Project[] = [
  {
    title: "Neural Notes",
    category: "AI",
    description:
      "A concept AI study assistant that organizes notes, extracts summaries, and helps students revise technical subjects faster.",
    stack: ["Next.js", "TypeScript", "AI Tools"],
    github: "https://github.com/",
    live: "https://vercel.com/"
  },
  {
    title: "Algo Visual Lab",
    category: "Algorithms",
    description:
      "Interactive algorithm visualizer placeholder for sorting, graph traversal, and data structure learning experiments.",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/",
    live: "https://vercel.com/"
  },
  {
    title: "Campus Connect",
    category: "Web",
    description:
      "A modern student utility platform concept for announcements, resources, events, and collaborative project discovery.",
    stack: ["Next.js", "React", "GitHub"],
    github: "https://github.com/",
    live: "https://vercel.com/"
  }
];

export const timeline: TimelineItem[] = [
  {
    year: "Foundation",
    title: "Started Programming",
    description:
      "Built the core habit of learning through code, syntax, debugging, and small practical experiments."
  },
  {
    year: "Growth",
    title: "Learning Data Structures & Algorithms",
    description:
      "Developing structured problem-solving skills with arrays, recursion, trees, graphs, and algorithmic thinking."
  },
  {
    year: "Exploration",
    title: "Exploring AI",
    description:
      "Studying how intelligent tools can improve software workflows, learning velocity, and user experiences."
  },
  {
    year: "Build",
    title: "Building Web Applications",
    description:
      "Creating responsive interfaces with React, Next.js, Tailwind CSS, and production-oriented development practices."
  },
  {
    year: "Next",
    title: "Future Software Engineering Goals",
    description:
      "Aiming to build reliable, intelligent, user-centered products while growing as a professional software engineer."
  }
];

export const achievements = [
  {
    title: "Project Milestone",
    description: "Placeholder for a featured build, hackathon result, or shipped product.",
    icon: Rocket
  },
  {
    title: "Academic Highlight",
    description: "Placeholder for academic awards, department recognition, or coursework excellence.",
    icon: GraduationCap
  },
  {
    title: "Coding Progress",
    description: "Placeholder for coding platform progress, contests, or problem-solving streaks.",
    icon: Trophy
  },
  {
    title: "AI Exploration",
    description: "Placeholder for AI experiments, tools, prototypes, or research-oriented learning.",
    icon: Sparkles
  }
];

export const githubStats = [
  { label: "Repositories", value: "12+", icon: Github },
  { label: "Contributions", value: "350+", icon: Cpu },
  { label: "Stars", value: "25+", icon: Sparkles },
  { label: "Coding Activity", value: "Active", icon: Database }
];

export const socials = [
  { label: "GitHub", href: "https://github.com/", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/", icon: Instagram },
  { label: "Email", href: "mailto:arijit@example.com", icon: Mail }
];
