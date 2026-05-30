"use client";

import { motion } from "framer-motion";
import { BrainCircuit, GraduationCap, Layers3 } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";

const highlights = [
  { label: "Degree", value: "B.Tech", icon: GraduationCap },
  { label: "Graduation", value: "2028", icon: Layers3 },
  { label: "Focus", value: "AI + Web", icon: BrainCircuit }
];

export function About() {
  return (
    <AnimatedSection
      id="about"
      eyebrow="About"
      title="A developer mindset shaped by curiosity, structure, and execution."
    >
      <div className="grid items-stretch gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7 }}
          className="glass rounded-2xl p-6 md:p-8"
        >
          <p className="text-lg leading-9 text-slate-200">
            Arijit Baksi is a Software Developer and B.Tech student at Kalyani
            Government Engineering College, expected to graduate in 2028. He is
            passionate about software development, intelligent systems, and building
            useful digital products that solve real problems.
          </p>
          <p className="mt-5 text-base leading-8 text-slate-300">
            His interests span AI, web development, algorithms, and problem solving.
            As a constant learner, Arijit enjoys turning ideas into real-world projects,
            improving through iteration, and developing the engineering discipline needed
            to build reliable modern software.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid gap-4"
        >
          {highlights.map((item) => (
            <div key={item.label} className="glass rounded-2xl p-6">
              <item.icon className="mb-5 h-7 w-7 text-cyan-300" />
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">{item.label}</p>
              <p className="mt-2 font-display text-2xl font-bold text-white">{item.value}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
