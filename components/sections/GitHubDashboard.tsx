"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";
import { githubStats } from "@/data/portfolio";

const cells = Array.from({ length: 91 }, (_, index) => {
  const level = [0.12, 0.22, 0.38, 0.56, 0.78][(index * 7 + index) % 5];
  return level;
});

export function GitHubDashboard() {
  return (
    <AnimatedSection
      eyebrow="GitHub"
      title="A contribution-style dashboard for growth signals."
      description="Placeholder metrics can be connected to live GitHub data later."
      className="bg-white/[0.018]"
    >
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          {githubStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              className="glass rounded-2xl p-6"
            >
              <stat.icon className="h-7 w-7 text-cyan-300" />
              <p className="mt-5 text-sm uppercase tracking-[0.22em] text-slate-400">{stat.label}</p>
              <p className="mt-2 font-display text-3xl font-bold text-white">{stat.value}</p>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6"
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <h3 className="font-display text-xl font-bold text-white">Coding Activity</h3>
            <span className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-200">
              Placeholder
            </span>
          </div>
          <div className="grid gap-2" style={{ gridTemplateColumns: "repeat(13, minmax(0, 1fr))" }}>
            {cells.map((level, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.004 }}
                className="aspect-square rounded-[4px] border border-white/8"
                style={{
                  backgroundColor: `rgba(0, 229, 255, ${level})`,
                  boxShadow: level > 0.5 ? "0 0 14px rgba(0,229,255,0.28)" : undefined
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
