"use client";

export function VisualAI() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(circle at 30% 50%, rgba(0,217,255,.15), transparent 60%), radial-gradient(circle at 70% 50%, rgba(124,92,255,.12), transparent 60%)",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,217,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 240">
        <defs>
          <linearGradient id="px1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#00d9ff" stopOpacity=".9" />
            <stop offset="1" stopColor="#7c5cff" stopOpacity=".9" />
          </linearGradient>
        </defs>
        <g stroke="url(#px1)" strokeWidth="1.2" fill="none" opacity=".85">
          <circle cx="80" cy="120" r="22" />
          <circle cx="200" cy="70" r="14" />
          <circle cx="200" cy="170" r="14" />
          <circle cx="320" cy="60" r="10" />
          <circle cx="320" cy="120" r="10" />
          <circle cx="320" cy="180" r="10" />
          <line x1="102" y1="120" x2="186" y2="70" />
          <line x1="102" y1="120" x2="186" y2="170" />
          <line x1="214" y1="70" x2="310" y2="60" />
          <line x1="214" y1="70" x2="310" y2="120" />
          <line x1="214" y1="170" x2="310" y2="120" />
          <line x1="214" y1="170" x2="310" y2="180" />
        </g>
        <g fill="#00d9ff">
          <circle cx="80" cy="120" r="3" />
          <circle cx="200" cy="70" r="2.5" />
          <circle cx="200" cy="170" r="2.5" />
          <circle cx="320" cy="60" r="2" />
          <circle cx="320" cy="120" r="2" />
          <circle cx="320" cy="180" r="2" />
        </g>
        <text x="20" y="225" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#00d9ff" opacity=".7">
          classifier.predict() · accuracy 0.94
        </text>
      </svg>
    </div>
  );
}

export function VisualBI() {
  const heights = [48, 72, 38, 88, 55, 68, 42, 78];
  return (
    <div className="absolute inset-6 flex gap-4 items-end">
      <div className="flex-1 flex gap-1.5 items-end h-full">
        {heights.map((h, i) => (
          <i
            key={i}
            className="flex-1 rounded-t-[3px] opacity-80"
            style={{
              height: `${h}%`,
              background: "linear-gradient(to top, #00d9ff, #7c5cff)",
            }}
          />
        ))}
      </div>
      <div className="w-20 h-20">
        <svg viewBox="0 0 60 60" className="w-full h-full">
          <circle cx="30" cy="30" r="22" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="7" />
          <circle
            cx="30"
            cy="30"
            r="22"
            fill="none"
            stroke="#00d9ff"
            strokeWidth="7"
            strokeDasharray="138"
            strokeDashoffset="48"
            transform="rotate(-90 30 30)"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

export function VisualCloud() {
  return (
    <div className="absolute inset-6 flex flex-col gap-3">
      <div className="border border-dashed border-cyan/40 rounded-lg p-2.5 flex-1">
        <span className="font-mono text-[10px] text-cyan uppercase tracking-wider block mb-2">
          VNet — prod
        </span>
        <div className="flex gap-2 mb-2">
          <span className="flex-1 font-mono text-[10px] px-2 py-1.5 bg-cyan/[0.08] border border-cyan/20 rounded text-ink-2 text-center">
            vm-web-01
          </span>
          <span className="flex-1 font-mono text-[10px] px-2 py-1.5 bg-cyan/[0.08] border border-cyan/20 rounded text-ink-2 text-center">
            vm-app-01
          </span>
        </div>
        <div className="flex gap-2">
          <span className="flex-1 font-mono text-[10px] px-2 py-1.5 bg-cyan/[0.08] border border-cyan/20 rounded text-ink-2 text-center">
            vm-db-01
          </span>
          <span className="flex-1 font-mono text-[10px] px-2 py-1.5 bg-cyan/[0.08] border border-cyan/20 rounded text-ink-2 text-center">
            vm-bckp-01
          </span>
        </div>
      </div>
      <div className="border border-dashed border-violet/40 rounded-lg p-2.5">
        <span className="font-mono text-[10px] text-violet uppercase tracking-wider block mb-2">
          AD · Identity
        </span>
        <div className="flex gap-2">
          <span className="flex-1 font-mono text-[10px] px-2 py-1.5 bg-cyan/[0.08] border border-cyan/20 rounded text-ink-2 text-center">
            Entra ID
          </span>
          <span className="flex-1 font-mono text-[10px] px-2 py-1.5 bg-cyan/[0.08] border border-cyan/20 rounded text-ink-2 text-center">
            RBAC
          </span>
        </div>
      </div>
    </div>
  );
}

export function VisualNLP() {
  return (
    <div className="absolute inset-6 flex flex-col gap-2">
      <span className="font-mono text-[11px] px-2.5 py-1.5 bg-white/[0.04] border border-white/[0.08] rounded text-ink-2">
        doc_001.pdf
      </span>
      <span className="font-mono text-[11px] px-2.5 py-1.5 bg-white/[0.04] border border-white/[0.08] rounded text-ink-2">
        contrat_v3.docx
      </span>
      <span className="font-mono text-[11px] px-2.5 py-1.5 bg-white/[0.04] border border-white/[0.08] rounded text-ink-2">
        spec_tech.md
      </span>
      <div className="mt-auto font-mono text-[11px] px-2.5 py-2 bg-cyan/[0.08] border border-cyan rounded text-cyan">
        › rechercher &quot;clause RGPD&quot;
      </div>
      <div className="flex flex-col gap-1">
        <i className="h-1.5 rounded-sm" style={{ background: "linear-gradient(90deg, rgba(0,217,255,.3), transparent)" }} />
        <i className="h-1.5 rounded-sm w-4/5" style={{ background: "linear-gradient(90deg, rgba(0,217,255,.3), transparent)" }} />
        <i className="h-1.5 rounded-sm w-3/5" style={{ background: "linear-gradient(90deg, rgba(0,217,255,.3), transparent)" }} />
      </div>
    </div>
  );
}

export function VisualDevOps() {
  const steps = [
    { t: "git push", ok: false },
    { t: "build", ok: false },
    { t: "test", ok: false },
    { t: "deploy", ok: false },
    { t: "✓ prod", ok: true },
  ];
  return (
    <div className="absolute inset-6 flex flex-col gap-2">
      {steps.map((s, i) => (
        <div
          key={i}
          className={`flex items-center gap-2.5 font-mono text-[11px] px-2.5 py-2 bg-white/[0.03] border-l-2 rounded-r ${
            s.ok ? "text-[#28c840]" : "text-ink-2"
          }`}
          style={{
            borderLeftColor: s.ok ? "#28c840" : "var(--cyan)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: s.ok ? "#28c840" : "var(--cyan)" }}
          />
          {s.t}
        </div>
      ))}
    </div>
  );
}
