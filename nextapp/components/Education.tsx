"use client";

import { motion } from "framer-motion";
import SectionHead from "./SectionHead";

const EDU = [
  {
    years: "2025 — 2027",
    deg: "Master Systèmes d'Information & Cloud",
    school: "EPSI Paris",
    desc: "Cursus en alternance dès septembre 2026. Modules clés :",
    modules: [
      "Cloud Computing",
      "Data Engineering",
      "Cybersécurité",
      "Architecture SI",
      "IA & Automatisation",
      "Gestion de projet",
    ],
    feat: true,
  },
  {
    years: "2024 — 2025",
    deg: "Bachelor 3 — Développement Full Stack",
    school: "Metaverse Paris",
    desc: "Stack moderne : React, Node.js, bases SQL/NoSQL, conteneurisation, méthodologies agiles.",
  },
  {
    years: "2023 — 2024",
    deg: "Bachelor 3 — Réseau & Sécurité",
    school: "Keyce Academy Douala",
    desc: "Fondations réseau TCP/IP, sécurité périmétrique, supervision et administration système.",
  },
];

export default function Education() {
  return (
    <section
      id="formation"
      className="max-w-[1280px] mx-auto"
      style={{ padding: "120px max(24px, 5vw)" }}
    >
      <SectionHead
        num="06"
        title="Formation académique."
        lede="Un cursus qui mêle systèmes, cloud, ingénierie de la donnée et culture du développement full-stack."
      />

      <div className="grid lg:grid-cols-[1.4fr_1fr_1fr] gap-5">
        {EDU.map((e, i) => (
          <motion.article
            key={e.school}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className={`rounded-[18px] p-7 transition-all hover:-translate-y-1 ${
              e.feat
                ? "border border-cyan/20"
                : "border border-white/[0.08] hover:border-white/[0.18]"
            }`}
            style={{
              background: e.feat
                ? "linear-gradient(135deg, rgba(0,217,255,.06), rgba(124,92,255,.03))"
                : "rgba(255,255,255,0.025)",
            }}
          >
            <div className="font-mono text-xs text-cyan tracking-[0.08em] mb-4">
              {e.years}
            </div>
            <div className="font-display text-xl font-medium tracking-tight leading-snug mb-1.5">
              {e.deg}
            </div>
            <div className="text-[13px] text-ink-3 font-mono mb-4">{e.school}</div>
            <p className="text-sm text-ink-2 leading-[1.55] mb-4">{e.desc}</p>
            {e.modules && (
              <div className="flex flex-wrap gap-1.5">
                {e.modules.map((m) => (
                  <span
                    key={m}
                    className="font-mono text-[11px] px-2.5 py-1 bg-cyan/[0.08] border border-cyan/[0.15] text-cyan rounded-md"
                  >
                    {m}
                  </span>
                ))}
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
