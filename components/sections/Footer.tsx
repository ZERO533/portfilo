import { navItems, socials } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="container-shell grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <a href="#home" className="font-display text-xl font-bold text-white">
            Arijit<span className="text-cyan-300">.</span>
          </a>
          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
            Software Developer building intelligent software and modern digital
            experiences through code, creativity, and continuous learning.
          </p>
        </div>
        <div className="grid gap-4">
          <div className="flex flex-wrap gap-4 text-sm font-semibold text-slate-300">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-cyan-300">
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex gap-3 md:justify-end">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={social.href.startsWith("mailto:") ? undefined : "noreferrer"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/7 text-slate-200 transition hover:border-cyan-300/50 hover:text-cyan-200"
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <p className="text-sm text-slate-500 md:col-span-2">
          &copy; {new Date().getFullYear()} Arijit Baksi. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
