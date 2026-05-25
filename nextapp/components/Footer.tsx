export default function Footer() {
  return (
    <footer
      className="border-t border-white/[0.08] mt-20"
      style={{
        padding: "60px max(24px, 5vw) 24px",
        background: "rgba(7, 9, 15, 0.5)",
      }}
    >
      <div className="max-w-[1280px] mx-auto grid lg:grid-cols-[1fr_1.5fr] gap-12 pb-10 border-b border-white/[0.08]">
        <div className="flex items-center gap-3.5">
          <span
            className="grid place-items-center w-[38px] h-[38px] rounded-[10px] font-display font-bold text-base text-bg"
            style={{
              background: "linear-gradient(135deg, #00d9ff 0%, #7c5cff 100%)",
              boxShadow: "0 6px 24px -8px #00d9ff",
            }}
          >
            OT
          </span>
          <div>
            <div className="font-display text-xl font-semibold">Orlando Toko</div>
            <div className="text-xs text-ink-3 font-mono tracking-wide">
              IT · Data · Cloud · IA Générative
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div>
            <div className="font-mono text-[11px] text-cyan uppercase tracking-[0.12em] mb-4">
              Navigation
            </div>
            {[
              { h: "#profil", l: "Profil" },
              { h: "#skills", l: "Compétences" },
              { h: "#xp", l: "Parcours" },
              { h: "#projects", l: "Projets" },
            ].map((a) => (
              <a key={a.h} href={a.h} className="block text-[13px] text-ink-2 py-1 hover:text-cyan">
                {a.l}
              </a>
            ))}
          </div>
          <div>
            <div className="font-mono text-[11px] text-cyan uppercase tracking-[0.12em] mb-4">
              Plus
            </div>
            {[
              { h: "#certs", l: "Certifications" },
              { h: "#formation", l: "Formation" },
              { h: "#objectif", l: "Objectif" },
              { h: "#contact", l: "Contact" },
            ].map((a) => (
              <a key={a.h} href={a.h} className="block text-[13px] text-ink-2 py-1 hover:text-cyan">
                {a.l}
              </a>
            ))}
          </div>
          <div>
            <div className="font-mono text-[11px] text-cyan uppercase tracking-[0.12em] mb-4">
              Contact
            </div>
            <a href="mailto:orlandotoko9@gmail.com" className="block text-[13px] text-ink-2 py-1 hover:text-cyan">
              orlandotoko9@gmail.com
            </a>
            <a href="tel:+33759330015" className="block text-[13px] text-ink-2 py-1 hover:text-cyan">
              +33 7 59 33 00 15
            </a>
            <a
              href="https://linkedin.com/in/orlando-toko"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[13px] text-ink-2 py-1 hover:text-cyan"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto pt-6 flex flex-col sm:flex-row sm:justify-between gap-2 text-xs text-ink-3 font-mono text-center">
        <span>© 2026 Orlando Toko. Tous droits réservés.</span>
        <span>Construit avec attention. Hébergé avec ambition.</span>
      </div>
    </footer>
  );
}
