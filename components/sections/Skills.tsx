"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";
import { skillGroups } from "@/data/portfolio";

export function Skills() {
  return (
    <AnimatedSection
      id="skills"
      eyebrow="Skills"
      title="A practical toolkit for building fast, modern software."
      description="Core programming fundamentals, frontend engineering, tools, and problem-solving capabilities."
      className="bg-white/[0.018]"
    >
      <motion.div
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.09 } }
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-120px" }}
        className="grid gap-5 md:grid-cols-2"
      >
        {skillGroups.map((group) => (
          <motion.article
            key={group.title}
            variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
            whileHover={{ y: -6 }}
            className="glass rounded-2xl p-6 transition"
          >
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-200">
                <group.icon size={24} />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">{group.title}</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm font-semibold text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </AnimatedSection>
  );
}
