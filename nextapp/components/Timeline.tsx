"use client";

import { motion } from "framer-motion";
import SectionHead from "./SectionHead";

const XP = [
  {
    date: "2025",
    role: "Chef de Projet Data & IT",
    org: "Clinkast · Stage de fin de Bachelor",
    badge: "Récent",
    missions: [
      "Pilotage de projets data et reporting auprès des équipes métiers",
      "Création de dashboards **Power BI** et recommandations stratégiques",
      "Analyse des besoins, formalisation et structuration des modèles SQL",
      "Coordination équipes techniques / métiers, suivi des KPIs",
      "Automatisation des rapports et démarche d'amélioration continue",
    ],
    tags: ["Power BI", "SQL", "Reporting", "Data storytelling", "Agile"],
  },
  {
    date: "2024",
    role: "Chef de Projet IT — Supervision",
    org: "ASECNA · Stage",
    missions: [
      "Supervision d'activités IT multi-sites et reporting opérationnel",
      "Suivi des incidents, gestion des alertes et qualification",
      "Coordination équipes systèmes, réseaux et exploitation",
      "Optimisation des processus SI et de la disponibilité applicative",
    ],
    tags: ["Supervision", "Zabbix", "Grafana", "Reporting", "Coordination"],
  },
  {
    date: "2023",
    role: "Assistant Chef de Projet IT",
    org: "ASECNA · Stage",
    missions: [
      "Documentation technique & support projet",
      "Suivi d'activités IT et reporting hebdomadaire",
      "Assistance à la coordination projet et communication métier",
      "Analyse d'incidents et alimentation des tableaux de bord",
    ],
    tags: ["Doc. technique", "Support", "Reporting", "Communication"],
  },
];

function renderMission(text: string) {
  // simple **bold** parser
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? (
      <strong key={i} className="text-ink font-semibold">
        {p.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{p}</span>
    )
  );
}

export default function Timeline() {
  return (
    <section
      id="xp"
      className="max-w-[1280px] mx-auto"
      style={{ padding: "120px max(24px, 5vw)" }}
    >
      <SectionHead
        num="03"
        title="Parcours professionnel."
        lede="Trois immersions qui ont structuré mon œil de chef de projet — du support technique au pilotage de projets data."
      />

      <ol className="relative max-w-[1000px] mx-auto list-none">
        {/* rail */}
        <div
          className="absolute top-5 bottom-5 w-px hidden md:block"
          style={{
            left: 88,
            background:
              "linear-gradient(to bottom, transparent, rgba(255,255,255,0.12) 8%, rgba(255,255,255,0.12) 92%, transparent)",
          }}
        />
        <div
          className="absolute top-5 bottom-5 left-[10px] w-px md:hidden"
          style={{
            background:
              "linear-gradient(to bottom, transparent, rgba(255,255,255,0.12) 8%, rgba(255,255,255,0.12) 92%, transparent)",
          }}
        />

        {XP.map((x, i) => (
          <motion.li
            key={x.date}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.2, 0.6, 0.2, 1] }}
            className="grid md:grid-cols-[80px_16px_1fr] grid-cols-[12px_1fr] gap-4 md:gap-6 items-start mb-8 relative"
          >
            <div className="font-display italic text-[22px] text-ink-3 md:pt-7 md:text-right col-span-2 md:col-span-1 order-1 md:order-none md:pl-0 pl-8">
              {x.date}
            </div>
            <div
              className="w-3 md:w-4 h-3 md:h-4 rounded-full md:mt-8 mt-3 order-2 md:order-none"
              style={{
                background: i === 0 ? "var(--cyan)" : "var(--bg)",
                border: "2px solid var(--cyan)",
                boxShadow: "0 0 0 4px var(--bg), 0 0 20px var(--cyan)",
              }}
            />
            <div
              className="rounded-[18px] p-7 transition-all hover:translate-x-1 border border-white/[0.08] hover:border-white/[0.18] order-3 md:order-none col-span-2 md:col-span-1"
              style={{ background: "rgba(255,255,255,0.025)" }}
            >
              <div className="flex justify-between items-start gap-3 mb-4 pb-4 border-b border-white/[0.08]">
                <div>
                  <div className="font-display text-2xl font-medium tracking-tight mb-1 leading-tight">
                    {x.role}
                  </div>
                  <div className="text-[13px] text-ink-3 font-mono tracking-wide">
                    {x.org}
                  </div>
                </div>
                {x.badge && (
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan/[0.15] text-cyan shrink-0">
                    {x.badge}
                  </span>
                )}
              </div>

              <ul className="flex flex-col gap-2 mb-4 list-none">
                {x.missions.map((m, j) => (
                  <li
                    key={j}
                    className="text-sm text-ink-2 pl-5 relative leading-[1.55]"
                  >
                    <span className="absolute left-0 text-cyan">—</span>
                    {renderMission(m)}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {x.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] px-2.5 py-1 bg-white/[0.04] border border-white/[0.08] rounded-md text-ink-3"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
