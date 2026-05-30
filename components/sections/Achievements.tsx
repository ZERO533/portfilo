"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";
import { achievements } from "@/data/portfolio";

export function Achievements() {
  return (
    <AnimatedSection
      id="achievements"
      eyebrow="Achievements"
      title="Highlights prepared for future milestones."
      description="These cards are intentionally editable placeholders for awards, certifications, contest results, internships, or shipped products."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((achievement, index) => (
          <motion.article
            key={achievement.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.55, delay: index * 0.07 }}
            whileHover={{ y: -6 }}
            className="glass rounded-2xl p-6"
          >
            <achievement.icon className="h-8 w-8 text-cyan-300" />
            <h3 className="mt-6 font-display text-xl font-bold text-white">{achievement.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{achievement.description}</p>
          </motion.article>
        ))}
      </div>
    </AnimatedSection>
  );
}
