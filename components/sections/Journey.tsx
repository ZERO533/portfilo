"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";
import { timeline } from "@/data/portfolio";

export function Journey() {
  return (
    <AnimatedSection
      id="journey"
      eyebrow="Journey"
      title="A learning path focused on depth and momentum."
      className="bg-white/[0.018]"
    >
      <div className="relative mx-auto max-w-4xl">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-300 via-violet-400 to-transparent md:block" />
        <div className="grid gap-5">
          {timeline.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, x: -22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.6, delay: index * 0.07 }}
              className="relative md:pl-12"
            >
              <span className="absolute left-[11px] top-7 hidden h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_22px_rgba(0,229,255,0.8)] md:block" />
              <div className="glass rounded-2xl p-6">
                <p className="text-sm font-bold uppercase tracking-[0.24em] text-cyan-300">
                  {item.year}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
