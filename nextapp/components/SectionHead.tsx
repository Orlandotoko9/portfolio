"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function SectionHead({
  num,
  title,
  lede,
  variant = "default",
}: {
  num: string;
  title: ReactNode;
  lede: string;
  variant?: "default" | "alt";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.2, 0.6, 0.2, 1] }}
      className="flex gap-8 mb-16 max-w-[900px]"
    >
      <span
        className={`font-mono text-[13px] tracking-[0.15em] pt-3 shrink-0 ${
          variant === "alt" ? "text-bg" : "text-cyan"
        }`}
      >
        {num}
      </span>
      <div>
        <h2
          className={`font-display font-normal tracking-[-0.025em] leading-[1.05] mb-4 ${
            variant === "alt" ? "text-bg" : ""
          }`}
          style={{ fontSize: "clamp(36px, 5vw, 56px)" }}
        >
          {title}
        </h2>
        <p
          className={`text-lg leading-[1.55] max-w-[640px] ${
            variant === "alt" ? "text-bg/80" : "text-ink-2"
          }`}
        >
          {lede}
        </p>
      </div>
    </motion.div>
  );
}
