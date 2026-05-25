"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Terminal from "./Terminal";
import KpiCard from "./KpiCard";
import AnimatedCounter from "./AnimatedCounter";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.2, 0.6, 0.2, 1] as const },
});

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center"
      style={{
        padding: "140px max(24px, 5vw) 80px",
      }}
    >
      <div className="max-w-[1280px] mx-auto w-full grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-[60px] items-center">
        {/* LEFT */}
        <div>
          <motion.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.12] text-[13px] font-medium text-ink-2 mb-8"
            style={{ backdropFilter: "blur(10px)" }}
          >
            <span className="dot-pulse" />
            Alternance · Septembre 2026 · Île-de-France
          </motion.div>

          <h1
            className="font-display font-normal tracking-[-0.035em] leading-none mb-8"
            style={{ fontSize: "clamp(48px, 7vw, 88px)" }}
          >
            <motion.span {...fadeUp(0.08)} className="block">
              Orchestrer
            </motion.span>
            <motion.span {...fadeUp(0.16)} className="block">
              <em className="italic text-ink-2 font-light">la donnée,</em>
            </motion.span>
            <motion.span {...fadeUp(0.24)} className="block">
              le cloud
            </motion.span>
            <motion.span {...fadeUp(0.32)} className="block">
              &amp; <span className="grad-text italic font-semibold">l&apos;IA</span>.
            </motion.span>
          </h1>

          <motion.p
            {...fadeUp(0.4)}
            className="text-[19px] text-ink-2 max-w-[540px] leading-[1.55] mb-7"
          >
            Je suis <strong className="text-ink font-semibold">Orlando Toko</strong>,
            étudiant en Master Systèmes d&apos;Information &amp; Cloud à EPSI Paris.
            Je conçois des dispositifs IT qui transforment la complexité métier en
            décisions, en automatismes et en valeur.
          </motion.p>

          <motion.div
            {...fadeUp(0.48)}
            className="flex flex-wrap items-center gap-3.5 text-[13px] text-ink-3 mb-9 font-mono uppercase tracking-[0.08em]"
          >
            <span>Chef de Projet IT</span>
            <span className="w-[3px] h-[3px] rounded-full bg-cyan" />
            <span>Data Analyst</span>
            <span className="w-[3px] h-[3px] rounded-full bg-cyan" />
            <span>Cloud &amp; SI</span>
            <span className="w-[3px] h-[3px] rounded-full bg-cyan" />
            <span>IA Générative</span>
          </motion.div>

          <motion.div {...fadeUp(0.56)} className="flex flex-wrap gap-4 mb-12">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium rounded-[10px] text-bg transition-all hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, #00d9ff 0%, #00b8d9 100%)",
                boxShadow:
                  "0 8px 24px -8px #00d9ff, inset 0 1px 0 rgba(255,255,255,0.3)",
              }}
            >
              Voir mes projets
              <ArrowRight size={18} />
            </a>
            <a
              href="/cv-orlando-toko.pdf"
              download
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium rounded-[10px] text-ink bg-white/[0.04] border border-white/[0.12] hover:bg-white/[0.08] hover:border-white/[0.18] transition-all"
              style={{ backdropFilter: "blur(10px)" }}
            >
              <Download size={18} />
              Télécharger le CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 py-3.5 text-sm font-medium text-ink group"
            >
              Me contacter
              <span className="inline-block transition-transform group-hover:translate-x-1.5">→</span>
            </a>
          </motion.div>

          <motion.div
            {...fadeUp(0.64)}
            className="grid grid-cols-4 gap-3 pt-8 border-t border-white/[0.08]"
          >
            <div>
              <AnimatedCounter target={3} />
              <div className="text-xs text-ink-3 leading-tight mt-1.5">
                Expériences<br />terrain
              </div>
            </div>
            <div>
              <AnimatedCounter target={15} suffix="+" />
              <div className="text-xs text-ink-3 leading-tight mt-1.5">
                Technologies<br />maîtrisées
              </div>
            </div>
            <div>
              <AnimatedCounter target={5} />
              <div className="text-xs text-ink-3 leading-tight mt-1.5">
                Projets<br />livrés
              </div>
            </div>
            <div>
              <AnimatedCounter target={2027} />
              <div className="text-xs text-ink-3 leading-tight mt-1.5">
                Diplôme<br />Master
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col gap-5">
          <motion.div {...fadeUp(0.2)}>
            <Terminal />
          </motion.div>
          <motion.div {...fadeUp(0.36)}>
            <KpiCard />
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#profil"
        aria-label="Faire défiler"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[11px] text-ink-3 uppercase tracking-[0.15em] flex flex-col items-center gap-2"
      >
        <span className="scroll-bar" />
        Scroll
      </a>
    </section>
  );
}
