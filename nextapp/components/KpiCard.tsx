"use client";

export default function KpiCard() {
  return (
    <div
      className="rounded-[14px] p-6 border border-white/[0.12]"
      style={{
        background: "rgba(10, 14, 26, 0.7)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 24px 48px -16px rgba(0,0,0,0.5)",
      }}
    >
      <div className="flex justify-between items-start mb-5">
        <div>
          <div className="font-mono text-[11px] text-ink-3 uppercase tracking-wider mb-1">
            SI Performance · Q1
          </div>
          <div className="font-display text-lg font-medium tracking-tight">
            Dashboard temps réel
          </div>
        </div>
        <div className="px-3 py-1.5 rounded-md font-mono text-xs font-semibold bg-cyan/[0.12] text-cyan">
          ↑ 12,4%
        </div>
      </div>

      <div className="h-[90px] mb-5">
        <svg viewBox="0 0 320 90" preserveAspectRatio="none" className="w-full h-full">
          <defs>
            <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#00d9ff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#00d9ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,70 L20,60 L45,64 L70,50 L95,55 L120,40 L150,48 L180,30 L210,38 L240,22 L270,28 L300,14 L320,18 L320,90 L0,90 Z"
            fill="url(#g1)"
          />
          <path
            className="kpi-line"
            d="M0,70 L20,60 L45,64 L70,50 L95,55 L120,40 L150,48 L180,30 L210,38 L240,22 L270,28 L300,14 L320,18"
            fill="none"
            stroke="#00d9ff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="grid grid-cols-4 gap-3 pt-4 border-t border-white/[0.08]">
        {[
          { k: "SLA", v: "99,2%" },
          { k: "Tickets", v: "348" },
          { k: "MTTR", v: "2h14" },
          { k: "Coût/€", v: "−18%" },
        ].map((s) => (
          <div key={s.k}>
            <div className="font-mono text-[10px] text-ink-3 uppercase tracking-wider mb-0.5">
              {s.k}
            </div>
            <div className="font-display text-lg font-medium tracking-tight">
              {s.v}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
