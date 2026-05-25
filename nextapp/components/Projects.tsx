"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import SectionHead from "./SectionHead";
import {
  VisualAI,
  VisualBI,
  VisualCloud,
  VisualNLP,
  VisualDevOps,
} from "./ProjectVisuals";

type Project = {
  visual: ReactNode;
  chip: string;
  year: string;
  title: string;
  description: ReactNode;
  tags: string[];
  feats: string[];
  kpi: string;
  kpiLabel: string;
  feat?: boolean;
};

const PROJECTS: Project[] = [
  {
    visual: <VisualAI />,
    chip: "Projet phare",
    year: "2025",
    title: "Plateforme IA de gestion de tickets IT",
    description: (
      <>
        Assistant intelligent connecté à <strong className="text-ink font-semibold">Microsoft Teams</strong>{" "}
        qui analyse, classifie et résout automatiquement les tickets de support en
        s&apos;appuyant sur une base de connaissances et un LLM.
      </>
    ),
    tags: ["Python", "Azure AI", "Power Automate", "API REST", "SQL"],
    feats: [
      "Classification automatique des incidents",
      "Chatbot support & réponses générées par IA",
      "Dashboard KPI temps de traitement",
    ],
    kpi: "−35%",
    kpiLabel: "Temps moyen de traitement",
    feat: true,
  },
  {
    visual: <VisualBI />,
    chip: "BI & Data",
    year: "2025",
    title: "Dashboard BI — Performance SI",
    description:
      "Plateforme Power BI centralisant les indicateurs IT et métiers : incidents, SLA, performance applicative, reporting hebdomadaire automatisé.",
    tags: ["Power BI", "SQL Server", "Excel", "ETL"],
    feats: [
      "KPIs temps réel",
      "Suivi des SLA & analyse incidents",
      "Reporting automatisé hebdomadaire",
    ],
    kpi: "+40%",
    kpiLabel: "Visibilité sur la performance SI",
  },
  {
    visual: <VisualCloud />,
    chip: "Cloud",
    year: "2025",
    title: "Infrastructure Azure sécurisée",
    description:
      "Architecture cloud Azure simulant une infrastructure d'entreprise : segmentation réseau, gestion des identités, sauvegardes et supervision.",
    tags: ["Azure", "Entra ID", "VM", "VNet", "RBAC"],
    feats: [
      "Gestion des utilisateurs & rôles",
      "Segmentation réseau & pare-feu",
      "Sauvegardes & supervision cloud",
    ],
    kpi: "100%",
    kpiLabel: "Disponibilité simulée",
  },
  {
    visual: <VisualNLP />,
    chip: "NLP",
    year: "2025",
    title: "Gestion documentaire intelligente",
    description:
      "Outil d'indexation, recherche sémantique et résumé automatique de documents techniques — un assistant qui lit pour vous.",
    tags: ["Python", "IA Générative", "NLP", "SQL"],
    feats: [
      "Moteur de recherche sémantique",
      "Résumé automatique & catégorisation",
      "Chatbot documentaire",
    ],
    kpi: "×7",
    kpiLabel: "Vitesse de recherche documentaire",
  },
  {
    visual: <VisualDevOps />,
    chip: "DevOps",
    year: "2024",
    title: "Pipeline CI/CD applicatif",
    description:
      "Pipeline d'intégration et déploiement continu pour applications web — du commit à la production en quelques minutes, avec tests automatisés.",
    tags: ["GitHub Actions", "Docker", "Jenkins", "Linux"],
    feats: [
      "Build & tests automatisés",
      "Déploiement continu sécurisé",
      "Monitoring post-release",
    ],
    kpi: "−60%",
    kpiLabel: "Erreurs de déploiement",
  },
];

function ProjectCard({ p, idx }: { p: Project; idx: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: (idx % 2) * 0.1, ease: [0.2, 0.6, 0.2, 1] }}
      className={`rounded-[18px] overflow-hidden border border-white/[0.08] hover:border-white/[0.18] hover:-translate-y-1.5 transition-all flex ${
        p.feat ? "lg:col-span-2 lg:flex-row flex-col" : "flex-col"
      }`}
      style={{
        background: "rgba(255,255,255,0.025)",
      }}
    >
      <div
        className={`relative overflow-hidden ${
          p.feat
            ? "lg:flex-[0_0_45%] lg:min-h-[360px] min-h-[200px] lg:border-r border-b lg:border-b-0 border-white/[0.08]"
            : "min-h-[200px] border-b border-white/[0.08]"
        }`}
        style={{ background: "linear-gradient(135deg, var(--bg-2), var(--bg-3))" }}
      >
        {p.visual}
      </div>

      <div
        className={`flex-1 flex flex-col ${p.feat ? "lg:p-10 p-7" : "p-7"}`}
      >
        <div className="flex justify-between items-center mb-4">
          <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 bg-cyan/[0.1] text-cyan rounded-full">
            {p.chip}
          </span>
          <span className="font-mono text-xs text-ink-3">{p.year}</span>
        </div>

        <h3
          className={`font-display font-medium tracking-[-0.02em] leading-tight mb-3 ${
            p.feat ? "text-3xl" : "text-2xl"
          }`}
        >
          {p.title}
        </h3>
        <p className="text-[15px] text-ink-2 leading-[1.55] mb-4">{p.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {p.tags.map((t) => (
            <span
              key={t}
              className="font-mono text-[11px] px-2.5 py-1 bg-white/[0.04] border border-white/[0.08] rounded-md text-ink-3"
            >
              {t}
            </span>
          ))}
        </div>

        <ul className="flex flex-col gap-1.5 mb-5 list-none">
          {p.feats.map((f, i) => (
            <li key={i} className="text-[13px] text-ink-2">
              → {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5 border-t border-white/[0.08] flex items-baseline gap-3.5">
          <span className="font-display text-4xl font-medium tracking-tight grad-text leading-none">
            {p.kpi}
          </span>
          <span className="text-xs text-ink-3 uppercase tracking-wider font-mono leading-tight">
            {p.kpiLabel}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="max-w-[1280px] mx-auto"
      style={{ padding: "120px max(24px, 5vw)" }}
    >
      <SectionHead
        num="04"
        title="Projets & réalisations."
        lede="Cinq projets-vitrines représentatifs de mes terrains de jeu : IA appliquée, BI, infrastructure cloud, NLP et DevOps."
      />

      <div className="grid lg:grid-cols-2 gap-6">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={i} p={p} idx={i} />
        ))}
      </div>
    </section>
  );
}
