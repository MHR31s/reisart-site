"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";

export default function WhatsAppButton() {
  // Em telas estreitas, esconde o botão flutuante enquanto a seção de
  // resultados (cases) está visível — ele cobria o tile "5,0" da Adilaine.
  const [sobreResultados, setSobreResultados] = useState(false);

  useEffect(() => {
    const alvo = document.getElementById("resultados");
    if (!alvo || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setSobreResultados(entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(alvo);
    return () => observer.disconnect();
  }, []);

  return (
    <TrackedLink
      href="https://wa.me/5519991392850"
      eventName="whatsapp_click"
      eventParams={{ location: "floating_button" }}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className={[
        "fixed right-6 bottom-24 z-50 flex h-16 w-16 items-center justify-center rounded-full",
        "bg-[#25D366] text-white",
        "shadow-[0_12px_35px_rgba(37,211,102,0.45)]",
        "transition-all duration-300",
        "hover:scale-110 hover:shadow-[0_16px_45px_rgba(37,211,102,0.55)]",
        "md:bottom-6",
        sobreResultados
          ? "max-md:pointer-events-none max-md:scale-90 max-md:opacity-0"
          : "",
      ].join(" ")}
    >
      <MessageCircle size={30} />
    </TrackedLink>
  );
}
