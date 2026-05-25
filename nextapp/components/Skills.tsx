"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionHead from "./SectionHead";

type SkillCat = {
  num: string;
  title: string;
  tagline: string;
  items: { name: string; level: number }[];
  accent?: boolean;
};

const SKILLS: SkillCat[] = [
  {
    num: "01",
    title: "Data & Business Intelligence",
    tagline: "Modéliser, visualiser, raconter la donnée.",
    items: [
      { name: "SQL", level: 85 },
      { name: "Power BI", level: 80 },
      { name: "Excel avancé", level: 88 },
      { name: "Data Viz", level: 78 },
      { name: "Reporting KPI", level: 82 },
      { name: "ETL (Talend)", level: 55 },
    ],
  },
  {
    num: "02",
    title: "Développement & Automatisation",
    tagline: "Coder, automatiser, déployer proprement.",
    items: [
      { name: "Python", level: 78 },
      { name: "API REST", level: 72 },
      { name: "GitHub", level: 80 },
      { name: "Scripts auto.", level: 75 },
      { name: "Power Automate", level: 68 },
      { name: "Bash", level: 60 },
    ],
  },
  {
    num: "03",
    title: "Cloud & Systèmes",
    tagline: "Provisionner, sécuriser, superviser.",
    items: [
      { name: "Azure", level: 72 },
      { name: "Microsoft 365", level: 82 },
      { name: "Active Directory", level: 70 },
      { name: "VMware", level: 65 },
      { name: "Linux", level: 75 },
      { name: "Windows Server", level: 70 },
      { name: "TCP/IP", level: 72 },
      { name: "Virtualisation", level: 68 },
    ],
  },
  {
    num: "04",
    title: "Gestion de projet",
    tagline: "Cadrer, planifier, embarquer les parties prenantes.",
    items: [
      { name: "Agile / Scrum", level: 78 },
      { name: "Cycle en V", level: 72 },
      { name: "PMO", level: 65 },
      { name: "Jira", level: 80 },
      { name: "Confluence", level: 78 },
      { name: "Doc. technique", level: 82 },
      { name: "Coord. métier/IT", level: 80 },
    ],
  },
  {
    num: "05",
    title: "IA & Innovation",
    tagline: "Prompter, automatiser, faire émerger de la valeur.",
    accent: true,
    items: [
      { name: "IA Générative", level: 76 },
      { name: "Prompt Engineering", level: 82 },
      { name: "Copilot Studio", level: 68 },
      { name: "Azure AI", level: 65 },
      { name: "Automatisation IA", level: 74 },
      { name: "Veille techno.", level: 88 },
    ],
  },
];

function SkillCard({ cat, span }: { cat: SkillCat; span: string }) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.2, 0.6, 0.2, 1] }}
      className={`${span} rounded-[18px] p-7 transition-all relative overflow-hidden hover:-translate-y-1 ${
        cat.accent
          ? "border border-cyan/20"
          : "border border-white/[0.08] hover:border-white/[0.18]"
      }`}
      style={{
        background: cat.accent
          ? "linear-gradient(135deg, rgba(0,217,255,0.05), rgba(124,92,255,0.03))"
          : "rgba(255,255,255,0.025)",
      }}
    >
      <header className="mb-6">
        <span className="font-mono text-[11px] text-cyan tracking-[0.12em] block mb-3">
          {cat.num}
        </span>
        <h3 className="font-display text-[22px] font-medium tracking-tight mb-1.5">
          {cat.title}
        </h3>
        <p className="text-[13px] text-ink-3 italic font-display">{cat.tagline}</p>
      </header>

      <ul className="flex flex-col gap-3 list-none">
        {cat.items.map((s) => (
          <li
            key={s.name}
            className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2"
          >
            <span className="text-[13px] text-ink-2 font-medium">{s.name}</span>
            <b className="font-mono text-[11px] text-ink-3 font-medium">{s.level}</b>
            <span className="col-span-2 h-[3px] bg-white/[0.05] rounded-[3px] overflow-hidden relative block">
              <span
                className={`bar-fill ${inView ? "in-view" : ""}`}
                style={{ "--w": `${s.level}%` } as React.CSSProperties}
              />
            </span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="max-w-[1280px] mx-auto"
      style={{ padding: "120px max(24px, 5vw)" }}
    >
      <SectionHead
        num="02"
        title="Compétences techniques."
        lede="Un socle structuré autour de cinq verticales — data, dev, cloud, projet, IA — chacune avec son outillage et ses livrables."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
        <SkillCard cat={SKILLS[0]} span="lg:col-span-2" />
        <SkillCard cat={SKILLS[1]} span="lg:col-span-2" />
        <SkillCard cat={SKILLS[2]} span="lg:col-span-2" />
        <SkillCard cat={SKILLS[3]} span="lg:col-span-3" />
        <SkillCard cat={SKILLS[4]} span="lg:col-span-3" />
      </div>
    </section>
  );
}
