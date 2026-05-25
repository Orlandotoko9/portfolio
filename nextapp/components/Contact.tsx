"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, Linkedin, Github, ArrowRight } from "lucide-react";
import SectionHead from "./SectionHead";

export default function Contact() {
  const [feedback, setFeedback] = useState<{ msg: string; ok: boolean } | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = (fd.get("name") as string)?.trim();
    const email = (fd.get("email") as string)?.trim();
    const msg = (fd.get("message") as string)?.trim();
    const subject = (fd.get("subject") as string) || "Opportunité d'alternance";
    const company = (fd.get("company") as string) || "";

    if (!name || !email || !msg) {
      setFeedback({ msg: "✗ Merci de remplir les champs requis.", ok: false });
      return;
    }
    const body = `Bonjour Orlando,\n\n${msg}\n\n--\n${name}${
      company ? " · " + company : ""
    }\n${email}`;
    window.location.href = `mailto:orlandotoko9@gmail.com?subject=${encodeURIComponent(
      "[Portfolio] " + subject
    )}&body=${encodeURIComponent(body)}`;
    setFeedback({ msg: "✓ Message prêt. Votre client mail s'ouvre…", ok: true });
    setTimeout(() => form.reset(), 800);
  };

  return (
    <section
      id="contact"
      className="max-w-[1280px] mx-auto"
      style={{ padding: "120px max(24px, 5vw)" }}
    >
      <SectionHead
        num="08"
        title="Discutons."
        lede="Une opportunité d'alternance, une question, un projet à challenger ? Le plus court chemin, c'est un message."
      />

      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8">
        <motion.aside
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-2"
        >
          <span className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-cyan/[0.08] border border-cyan/25 text-[13px] font-medium text-cyan mb-3 self-start">
            <span className="dot-pulse" />
            Disponible · Septembre 2026
          </span>

          <ContactRow
            href="mailto:orlandotoko9@gmail.com"
            icon={<Mail size={18} />}
            k="Email"
            v="orlandotoko9@gmail.com"
          />
          <ContactRow
            href="tel:+33759330015"
            icon={<Phone size={18} />}
            k="Téléphone"
            v="+33 7 59 33 00 15"
          />
          <ContactRow
            href="https://linkedin.com/in/orlando-toko"
            icon={<Linkedin size={18} />}
            k="LinkedIn"
            v="/in/orlando-toko"
            external
          />
          <ContactRow
            href="https://github.com/"
            icon={<Github size={18} />}
            k="GitHub"
            v="github.com/orlandotoko"
            external
          />

          <div
            className="mt-3 p-5 rounded-xl border border-cyan/15"
            style={{
              background:
                "linear-gradient(135deg, rgba(0,217,255,.06), rgba(124,92,255,.03))",
            }}
          >
            <div className="font-mono text-[11px] text-cyan uppercase tracking-wider mb-1.5">
              Rythme alternance
            </div>
            <div className="font-display text-[17px] font-medium mb-1.5">
              2 semaines entreprise · 1 semaine école
            </div>
            <div className="text-xs text-ink-3">
              Durée : 24 mois · Permis B · Mobile Île-de-France
            </div>
          </div>
        </motion.aside>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          onSubmit={handleSubmit}
          noValidate
          className="rounded-[18px] p-9 border border-white/[0.08] grid grid-cols-1 md:grid-cols-2 gap-5 h-fit"
          style={{ background: "rgba(255,255,255,0.025)" }}
        >
          <Field name="name" label="Nom complet" placeholder="Marie Dupont" required />
          <Field
            name="email"
            type="email"
            label="Email professionnel"
            placeholder="marie.dupont@entreprise.com"
            required
          />
          <Field name="company" label="Entreprise" placeholder="Devoteam, Capgemini, ..." />
          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs text-ink-3 uppercase tracking-wider">
              Sujet
            </label>
            <select
              name="subject"
              className="bg-white/[0.02] border border-white/[0.12] rounded-lg px-3.5 py-3 text-sm text-ink focus:outline-none focus:border-cyan focus:bg-cyan/[0.04] transition-all"
            >
              <option>Opportunité d&apos;alternance</option>
              <option>Entretien</option>
              <option>Question technique</option>
              <option>Autre</option>
            </select>
          </div>
          <div className="md:col-span-2 flex flex-col gap-2">
            <label className="font-mono text-xs text-ink-3 uppercase tracking-wider">
              Message
            </label>
            <textarea
              name="message"
              rows={5}
              required
              placeholder="Bonjour Orlando, nous recherchons un alternant pour..."
              className="bg-white/[0.02] border border-white/[0.12] rounded-lg px-3.5 py-3 text-sm text-ink placeholder:text-ink-3 focus:outline-none focus:border-cyan focus:bg-cyan/[0.04] transition-all resize-y"
            />
          </div>

          <button
            type="submit"
            className="md:col-span-2 mt-2 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium rounded-[10px] text-bg transition-all hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, #00d9ff 0%, #00b8d9 100%)",
              boxShadow:
                "0 8px 24px -8px #00d9ff, inset 0 1px 0 rgba(255,255,255,0.3)",
            }}
          >
            Envoyer le message
            <ArrowRight size={18} />
          </button>

          <div
            className={`md:col-span-2 text-center text-[13px] min-h-[18px] ${
              feedback?.ok === false ? "text-red-400" : "text-cyan"
            }`}
          >
            {feedback?.msg}
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function ContactRow({
  href,
  icon,
  k,
  v,
  external,
}: {
  href: string;
  icon: React.ReactNode;
  k: string;
  v: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="flex items-center gap-4 px-5 py-4 rounded-xl border border-white/[0.08] hover:border-white/[0.18] hover:bg-white/[0.04] transition-all"
      style={{ background: "rgba(255,255,255,0.025)" }}
    >
      <span
        className="w-10 h-10 grid place-items-center rounded-[10px] text-cyan shrink-0"
        style={{ background: "rgba(0,217,255,0.08)" }}
      >
        {icon}
      </span>
      <span>
        <div className="font-mono text-xs text-ink-3 uppercase tracking-wider mb-0.5">
          {k}
        </div>
        <div className="text-sm text-ink font-medium">{v}</div>
      </span>
    </a>
  );
}

function Field({
  name,
  label,
  placeholder,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-mono text-xs text-ink-3 uppercase tracking-wider">
        {label}
      </label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="bg-white/[0.02] border border-white/[0.12] rounded-lg px-3.5 py-3 text-sm text-ink placeholder:text-ink-3 focus:outline-none focus:border-cyan focus:bg-cyan/[0.04] transition-all"
      />
    </div>
  );
}
