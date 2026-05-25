"use client";

import { useEffect, useState } from "react";

type Line =
  | { type: "cmd"; text: string }
  | { type: "out"; text: string }
  | { type: "ok"; text: string }
  | { type: "cursor" };

const SEQUENCE: Line[] = [
  { type: "cmd", text: "whoami" },
  { type: "out", text: "orlando_toko · M1 SI & Cloud · EPSI Paris" },
  { type: "cmd", text: "cat profile.json" },
  { type: "out", text: '{ "role": "Chef de Projet IT junior",' },
  { type: "out", text: '  "stack": ["Azure", "Power BI", "Python"],' },
  { type: "out", text: '  "available": "September 2026" }' },
  { type: "cmd", text: "deploy --target=alternance --duration=24mo" },
  { type: "out", text: "→ rythme: 2 sem. entreprise / 1 sem. école" },
  { type: "out", text: "→ mobilité: Île-de-France ✓" },
  { type: "ok", text: "✓ ready for next mission." },
  { type: "cursor" },
];

export default function Terminal() {
  const [shown, setShown] = useState<number>(0);

  useEffect(() => {
    let delay = 600;
    const timers: ReturnType<typeof setTimeout>[] = [];
    SEQUENCE.forEach((line, i) => {
      const t = setTimeout(() => setShown((s) => Math.max(s, i + 1)), delay);
      timers.push(t);
      delay += line.type === "cmd" ? 700 : 280;
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div
      className="rounded-[14px] overflow-hidden border border-white/[0.12]"
      style={{
        background: "rgba(10, 14, 26, 0.7)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 24px 48px -16px rgba(0,0,0,0.5)",
      }}
    >
      <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.03] border-b border-white/[0.08]">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-ink-3">
          orlando@epsi: ~/portfolio
        </span>
        <span className="ml-auto font-mono text-[11px] text-cyan uppercase tracking-wider">
          live shell
        </span>
      </div>

      <div
        className="p-5 font-mono text-[13px] leading-[1.7] text-ink-2"
        style={{ minHeight: 240 }}
      >
        {SEQUENCE.slice(0, shown).map((line, i) => {
          if (line.type === "cmd") {
            return (
              <div key={i} className="animate-fade-up">
                <span className="text-cyan mr-2">›</span>
                <span className="text-ink">{line.text}</span>
              </div>
            );
          }
          if (line.type === "out") {
            return (
              <div key={i} className="text-ink-3 pl-[18px] animate-fade-up">
                {line.text}
              </div>
            );
          }
          if (line.type === "ok") {
            return (
              <div
                key={i}
                className="pl-[18px] animate-fade-up"
                style={{ color: "#28c840" }}
              >
                {line.text}
              </div>
            );
          }
          return (
            <div key={i} className="animate-fade-up">
              <span className="text-cyan mr-2">›</span>
              <span className="term-cursor" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
