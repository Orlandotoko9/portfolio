"use client";

import { motion } from "framer-motion";
import SectionHead from "./SectionHead";

const INTERESTS = [
  "Gestion de projet IT",
  "Cloud computing",
  "Data analytics",
  "IA générative",
  "Automatisation",
  "Cybersécurité",
  "Systèmes d'information",
];

const SOFT = [
  { k: "Analytique.", v: "Décomposer, prioriser, mesurer." },
  { k: "Rigueur.", v: "Documenter avant de livrer." },
  { k: "Communication.", v: "Parler métier ET technique." },
  { k: "Leadership.", v: "Coordonner sans imposer." },
  { k: "Adaptabilité.", v: "S'aligner sur le contexte." },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: [0.2, 0.6, 0.2, 1] as const },
};

export default function Profile() {
  return (
    <section
      id="profil"
      className="max-w-[1280px] mx-auto"
      style={{ padding: "120px max(24px, 5vw)" }}
    >
      <SectionHead
        num="01"
        title="Le profil derrière le projet."
        lede="Un étudiant hybride à la croisée du pilotage, de la donnée et du cloud — formé à transformer un besoin métier en livrable IT mesurable."
      />

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6">
        <motion.div
          {...fadeUp}
          className="rounded-[18px] p-10 border border-white/[0.08] hover:border-white/[0.12] transition-colors"
          style={{
            background: "rgba(255,255,255,0.025)",
            backdropFilter: "blur(20px)",
          }}
        >
          <div className="font-mono text-[11px] text-cyan uppercase tracking-[0.12em] mb-5">
            À propos
          </div>
          <p className="text-[17px] text-ink-2 leading-[1.65] mb-4">
            Je m&apos;appelle{" "}
            <strong className="text-ink font-semibold">Orlando Toko</strong>.
            Aujourd&apos;hui en Master 1{" "}
            <strong className="text-ink font-semibold">
              Systèmes d&apos;Information &amp; Cloud à EPSI Paris
            </strong>
            , je construis ma trajectoire à l&apos;intersection de trois mondes :
            la <em className="font-display italic text-cyan">gestion de projet IT</em>,
            la <em className="font-display italic text-cyan">donnée</em> et le{" "}
            <em className="font-display italic text-cyan">cloud</em>.
          </p>
          <p className="text-[17px] text-ink-2 leading-[1.65]">
            J&apos;aime ce moment précis où une exigence métier floue se transforme
            en spécification claire, puis en dashboard, en pipeline ou en
            architecture. Ce que je cherche en alternance ? Un environnement
            exigeant où je peux apprendre vite, livrer proprement et contribuer
            dès le premier sprint.
          </p>
          <ul className="grid sm:grid-cols-2 gap-3 mt-6 pt-6 border-t border-white/[0.08] list-none">
            {[
              "Analyse des besoins & cadrage fonctionnel",
              "Coordination équipes techniques / métiers",
              "Reporting, KPIs et data storytelling",
              "Veille IA générative & automatisation",
            ].map((t) => (
              <li key={t} className="text-sm text-ink-2 flex gap-2.5">
                <span className="text-cyan">→</span>
                {t}
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="flex flex-col gap-6">
          <motion.div
            {...fadeUp}
            className="rounded-[18px] p-8 border border-white/[0.08] hover:border-white/[0.12] transition-colors"
            style={{
              background: "rgba(255,255,255,0.025)",
              backdropFilter: "blur(20px)",
            }}
          >
            <div className="font-mono text-[11px] text-cyan uppercase tracking-[0.12em] mb-5">
              Centres d&apos;intérêt
            </div>
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map((i) => (
                <span
                  key={i}
                  className="px-3.5 py-2 rounded-lg text-[13px] text-ink-2 font-medium bg-white/[0.04] border border-white/[0.12] hover:border-cyan hover:text-cyan hover:bg-cyan/[0.12] transition-all"
                >
                  {i}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="rounded-[18px] p-8 border border-white/[0.08] hover:border-white/[0.12] transition-colors"
            style={{
              background: "rgba(255,255,255,0.025)",
              backdropFilter: "blur(20px)",
            }}
          >
            <div className="font-mono text-[11px] text-cyan uppercase tracking-[0.12em] mb-5">
              Soft skills
            </div>
            <div className="flex flex-col gap-3.5">
              {SOFT.map((s) => (
                <div key={s.k} className="text-sm text-ink-2 leading-[1.5]">
                  <strong className="font-display italic text-cyan font-medium mr-1">
                    {s.k}
                  </strong>
                  {s.v}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
