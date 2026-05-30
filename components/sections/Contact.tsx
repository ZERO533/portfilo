"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { socials } from "@/data/portfolio";

export function Contact() {
  return (
    <AnimatedSection
      id="contact"
      eyebrow="Contact"
      title="Let's build something thoughtful and useful."
      description="Use the form as a front-end-ready contact surface. Connect it to Formspree, Resend, or a Next.js server action when deploying."
    >
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.form
          initial={{ opacity: 0, x: -22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          className="glass grid gap-4 rounded-2xl p-6 md:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold text-slate-200">
              Name
              <input
                required
                name="name"
                placeholder="Your name"
                className="rounded-xl border border-white/12 bg-[#050816]/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-200">
              Email
              <input
                required
                type="email"
                name="email"
                placeholder="you@example.com"
                className="rounded-xl border border-white/12 bg-[#050816]/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300"
              />
            </label>
          </div>
          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Subject
            <input
              required
              name="subject"
              placeholder="Project, collaboration, or opportunity"
              className="rounded-xl border border-white/12 bg-[#050816]/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300"
            />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Message
            <textarea
              required
              name="message"
              rows={6}
              placeholder="Write your message..."
              className="resize-none rounded-xl border border-white/12 bg-[#050816]/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300"
            />
          </label>
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-cyan-300/70 bg-cyan-300 px-6 text-sm font-bold text-slate-950 transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-[#050816]"
          >
            <Send className="mr-2 h-4 w-4" />
            Send Message
          </button>
        </motion.form>
        <motion.div
          initial={{ opacity: 0, x: 22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          className="glass rounded-2xl p-6 md:p-8"
        >
          <h3 className="font-display text-2xl font-bold text-white">Social Links</h3>
          <p className="mt-4 leading-8 text-slate-300">
            Connect across developer and professional platforms. Replace placeholder URLs
            with Arijit’s final profiles before launch.
          </p>
          <div className="mt-7 grid gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={social.href.startsWith("mailto:") ? undefined : "noreferrer"}
                className="flex items-center justify-between rounded-xl border border-white/12 bg-white/7 px-4 py-4 text-slate-200 transition hover:border-cyan-300/50 hover:text-white"
              >
                <span className="inline-flex items-center gap-3 font-semibold">
                  <social.icon className="h-5 w-5 text-cyan-300" />
                  {social.label}
                </span>
                <span aria-hidden="true">-&gt;</span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
