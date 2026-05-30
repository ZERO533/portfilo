"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { useMemo, useState } from "react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { projects, type Project } from "@/data/portfolio";

const filters: Array<Project["category"] | "All"> = ["All", "AI", "Web", "Algorithms"];

export function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((project) => project.category === active)),
    [active]
  );

  return (
    <AnimatedSection
      id="projects"
      eyebrow="Projects"
      title="Selected project concepts ready for real builds."
      description="Editable showcase cards with screenshots, descriptions, stack labels, repository links, and live demo links."
    >
      <div className="mb-8 flex flex-wrap justify-center gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
              active === filter
                ? "border-cyan-300 bg-cyan-300 text-slate-950"
                : "border-white/15 bg-white/7 text-slate-200 hover:border-cyan-300/60"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, index) => (
          <motion.article
            layout
            key={project.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.55, delay: index * 0.06 }}
            whileHover={{ y: -8 }}
            className="glass scanline overflow-hidden rounded-2xl"
          >
            <div className="relative aspect-[16/10] border-b border-white/10 bg-[#071225]">
              <div className="absolute inset-5 rounded-xl border border-cyan-300/20 bg-[linear-gradient(135deg,rgba(0,229,255,0.25),rgba(124,58,237,0.18),rgba(255,255,255,0.04))]" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-lg border border-white/12 bg-[#050816]/70 px-4 py-3 backdrop-blur">
                <span className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-200">
                  {project.category}
                </span>
                <span className="h-2 w-16 rounded-full bg-cyan-300/70" />
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-display text-2xl font-bold text-white">{project.title}</h3>
              <p className="mt-2 text-sm font-bold text-cyan-300">Project is ongoing.</p>
              <p className="mt-3 min-h-24 text-sm leading-7 text-slate-300">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/7 px-3 py-1 text-xs font-semibold text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/8 px-4 py-3 text-sm font-bold text-white transition hover:border-cyan-300/60"
                >
                  <Github className="mr-2 h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-cyan-300/50 bg-cyan-300 px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-white"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Demo
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </AnimatedSection>
  );
}
