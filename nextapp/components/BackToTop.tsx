"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      aria-label="Retour en haut"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-6 right-6 w-11 h-11 rounded-full grid place-items-center text-cyan transition-all z-[99] ${
        show ? "opacity-100" : "opacity-0 pointer-events-none"
      } hover:-translate-y-1`}
      style={{
        background: "rgba(0, 217, 255, 0.12)",
        border: "1px solid rgba(0, 217, 255, 0.3)",
        backdropFilter: "blur(20px)",
      }}
    >
      <ArrowUp size={18} />
    </button>
  );
}
