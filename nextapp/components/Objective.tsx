"use client";

import { motion } from "framer-motion";

const ROLES = [
  {
    h: "Chef de Projet IT",
    p: "Piloter un portefeuille de projets data & SI, du cadrage au run.",
  },
  {
    h: "Consultant Cloud / Data",
    p: "Accompagner des clients sur leurs trajectoires Azure et leurs plateformes BI.",
  },
  {
    h: "PMO IT",
    p: "Structurer la gouvernance, les KPIs et les rituels d'un portefeuille projet.",
  },
  {
    h: "AI Project Manager",
    p: "Cadrer et déployer des produits IA générative à l'échelle de l'entreprise.",
  },
  {
    h: "Consultant Transformation Digitale",
    p: "Aligner ambitions stratégiques, capacités IT et conduite du changement.",
  },
];

export default function Objective() {
  return (
    <section
      id="objectif"
      className="max-w-[1280px] mx-auto"
      style={{ padding: "120px max(24px, 5vw)" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="grid lg:grid-cols-2 gap-10 lg:gap-[60px] rounded-[28px] relative overflow-hidden text-bg"
        style={{
          padding: "clamp(48px, 6vw, 80px) clamp(28px, 4vw, 60px)",
          background: "linear-gradient(135deg, #00d9ff 0%, #008cb3 100%)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(255,255,255,.2), transparent 50%), url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'.9\' numOctaves=\'3\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'.3\'/%3E%3C/svg%3E")',
            mixBlendMode: "overlay",
          }}
        />
        <div className="relative z-10">
          <span className="font-mono text-[13px] tracking-[0.15em] mb-4 inline-block opacity-60">
            07
          </span>
          <h2
            className="font-display font-normal tracking-[-0.025em] leading-[1.05] mb-6"
            style={{ fontSize: "clamp(36px, 4.5vw, 52px)" }}
          >
            Mon prochain chapitre.
          </h2>
          <p className="text-base leading-[1.65] mb-4 text-bg/85">
            Je cherche une alternance — <strong className="font-bold text-bg">24 mois</strong>,
            rythme{" "}
            <strong className="font-bold text-bg">
              2 semaines entreprise / 1 semaine école
            </strong>
            , à partir de <strong className="font-bold text-bg">Septembre 2026</strong>.
            Idéalement en région parisienne, dans une DSI ambitieuse, un cabinet
            de conseil ou une entreprise tech qui voit l&apos;IT comme un levier
            de transformation, pas comme un centre de coûts.
          </p>
          <p className="text-base leading-[1.65] text-bg/85">
            À court terme : devenir un alternant fiable, capable de livrer en
            autonomie sur des sujets data, cloud ou pilotage projet. À moyen
            terme : me spécialiser sur l&apos;un de ces axes :
          </p>
        </div>

        <div className="relative z-10 flex flex-col gap-4">
          {ROLES.map((r, i) => (
            <motion.div
              key={r.h}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
              className="flex gap-4 p-5 rounded-xl text-ink hover:translate-x-1.5 transition-transform"
              style={{
                background: "rgba(7, 9, 15, 0.85)",
                backdropFilter: "blur(10px)",
              }}
            >
              <span className="font-display text-xl text-cyan shrink-0">→</span>
              <div>
                <h4 className="font-display text-[17px] font-medium tracking-tight mb-0.5">
                  {r.h}
                </h4>
                <p className="text-[13px] text-ink-2 leading-[1.45]">{r.p}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
