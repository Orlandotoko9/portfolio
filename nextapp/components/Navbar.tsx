"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#profil", label: "Profil" },
  { href: "#skills", label: "Compétences" },
  { href: "#xp", label: "Parcours" },
  { href: "#projects", label: "Projets" },
  { href: "#certs", label: "Certifs" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between gap-6 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-bg/85 border-b border-white/[0.08]"
          : "py-4 bg-bg/55"
      }`}
      style={{
        paddingLeft: "max(24px, 5vw)",
        paddingRight: "max(24px, 5vw)",
        backdropFilter: "blur(20px) saturate(140%)",
        WebkitBackdropFilter: "blur(20px) saturate(140%)",
      }}
    >
      <a href="#hero" className="flex items-center gap-3">
        <span
          className="grid place-items-center w-[38px] h-[38px] rounded-[10px] font-display font-bold text-base text-bg"
          style={{
            background: "linear-gradient(135deg, #00d9ff 0%, #7c5cff 100%)",
            boxShadow: "0 6px 24px -8px #00d9ff",
          }}
        >
          OT
        </span>
        <span className="font-display font-semibold text-lg tracking-tight">
          Orlando<span className="text-cyan italic">Toko</span>
        </span>
      </a>

      <nav className="hidden lg:flex gap-9">
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={`text-sm font-medium relative transition-colors ${
              active === l.href.slice(1) ? "text-cyan" : "text-ink-2 hover:text-ink"
            }`}
          >
            {l.label}
            <span
              className={`absolute left-0 right-0 -bottom-1.5 h-px bg-cyan origin-left transition-transform duration-300 ${
                active === l.href.slice(1) ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </a>
        ))}
      </nav>

      <div className="hidden lg:flex items-center gap-4">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium text-ink-2 bg-cyan/10 border border-cyan/20">
          <span className="dot-pulse" />
          Dispo Sept. 2026
        </span>
        <a
          href="#contact"
          className="px-4 py-2 text-[13px] font-medium rounded-[10px] bg-white/[0.04] border border-white/[0.12] hover:bg-white/[0.08] hover:border-white/[0.18] transition-all"
        >
          Contact
        </a>
      </div>

      <button
        aria-label="Menu"
        onClick={() => setOpen((s) => !s)}
        className="lg:hidden text-ink"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile drawer */}
      {open && (
        <div
          className="lg:hidden fixed top-[64px] right-4 left-4 bg-bg-2/95 border border-white/10 rounded-xl p-6 flex flex-col gap-4 z-[200]"
          style={{ backdropFilter: "blur(20px)" }}
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-ink-2 hover:text-cyan"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
