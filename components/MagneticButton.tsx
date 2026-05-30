"use client";

import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type MagneticButtonProps = HTMLMotionProps<"a"> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary:
    "border-cyan-300/70 bg-cyan-300 text-slate-950 shadow-[0_0_34px_rgba(0,229,255,0.35)] hover:bg-white",
  secondary:
    "border-violet-300/60 bg-violet-500/20 text-white shadow-[0_0_34px_rgba(124,58,237,0.28)] hover:border-violet-200",
  ghost: "border-white/20 bg-white/6 text-white hover:border-cyan-200/60 hover:bg-white/10"
};

export function MagneticButton({
  children,
  className = "",
  variant = "primary",
  ...props
}: MagneticButtonProps) {
  return (
    <motion.a
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex min-h-12 items-center justify-center rounded-full border px-5 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-[#050816] sm:px-6 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.a>
  );
}
