"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Send } from "lucide-react";
import dynamic from "next/dynamic";
import { MagneticButton } from "@/components/MagneticButton";

const NeuralNetwork = dynamic(
  () => import("@/components/NeuralNetwork").then((mod) => mod.NeuralNetwork),
  { ssr: false }
);

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-28"
    >
      <NeuralNetwork />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#050816_0%,rgba(5,8,22,0.78)_40%,rgba(5,8,22,0.22)_100%)]" />
      <div className="container-shell relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_#00E5FF]" />
            B.Tech 2028 - Kalyani Government Engineering College
          </div>
          <p className="mb-4 font-display text-lg font-semibold uppercase tracking-[0.28em] text-violet-200">
            Software Developer
          </p>
          <h1 className="font-display text-5xl font-black leading-[0.96] text-white sm:text-6xl md:text-7xl lg:text-8xl">
            Arijit <span className="text-gradient">Baksi</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl">
            Building intelligent software and modern digital experiences through code,
            creativity, and continuous learning.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <MagneticButton href="#projects">View Projects</MagneticButton>
            <MagneticButton href="/resume" download="Arijit_Biodata.pdf" variant="secondary">
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              <Send className="mr-2 h-4 w-4" />
              Contact Me
            </MagneticButton>
          </div>
        </motion.div>
      </div>
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-7 left-1/2 z-10 hidden h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-white/15 bg-white/8 text-cyan-200 backdrop-blur md:inline-flex"
      >
        <ArrowDown size={18} />
      </motion.a>
    </section>
  );
}
