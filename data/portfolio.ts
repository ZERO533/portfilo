import {
  BrainCircuit,
  Code2,
  Github,
  Globe2,
  Mail,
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
    skills: ["Java", "Python", "JavaScript"]
  },
  {
    title: "Frontend",
    icon: Globe2,
    skills: ["HTML", "CSS", "Tailwind CSS", "React"]
  },
  {
    title: "Tools",
    icon: Terminal,
    skills: ["Git", "GitHub", "VS Code"]
  },
  {
    title: "Additional",
    icon: BrainCircuit,
    skills: ["Problem Solving", "Data Structures", "Algorithms", "AI Tools"]
  }
];

export const projects: Project[] = [
  {
    title: "Future Tech",
    category: "Web",
    description:
      "A live web project built and deployed by Arijit.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ZERO533",
    live: "https://future-tech-henna-pi.vercel.app/"
  },
  {
    title: "Personal Portfolio",
    category: "Web",
    description:
      "A personal portfolio website presenting my skills, projects, and coding progress.",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/ZERO533",
    live: "https://portfilo-three-sigma.vercel.app/"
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
    title: "LeetCode Problem Solver",
    description: "Solved more than 280 problems on LeetCode while building data structures and algorithms skills.",
    icon: Trophy
  }
];

export const githubStats = [
  { label: "LeetCode Problems", value: "280+", icon: Trophy },
  { label: "GitHub", value: "ZERO533", icon: Github }
];

export const socials = [
  { label: "GitHub", href: "https://github.com/ZERO533", icon: Github },
  { label: "LeetCode", href: "https://leetcode.com/u/ari533/", icon: Code2 },
  { label: "Email", href: "mailto:arijitbaksi7908@gmail.com", icon: Mail }
];
