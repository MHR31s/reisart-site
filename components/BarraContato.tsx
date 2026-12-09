import { MessageCircle, Phone } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";

/**
 * Barra de contato fixa no mobile (lição 5 da análise dos 10 sites —
 * Scorpion): WhatsApp · Ligar · Diagnóstico sempre visíveis.
 * Só aparece em telas estreitas; no desktop o contato já está no header
 * e no botão flutuante. O botão flutuante fica acima dela (bottom-24).
 */
export default function BarraContato() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#2144FF]/30 bg-[#05070D]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-3 gap-2 px-3 py-2.5">
        <TrackedLink
          href="https://wa.me/5519991392850"
          eventName="whatsapp_click"
          eventParams={{ location: "sticky_bar" }}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-2 text-sm font-extrabold text-white"
        >
          <MessageCircle size={17} />
          WhatsApp
        </TrackedLink>
        <a
          href="tel:+5519991392850"
          aria-label="Ligar para a Reisart"
          className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-2 text-sm font-extrabold text-white"
        >
          <Phone size={16} />
          Ligar
        </a>
        <TrackedLink
          href="/diagnostico"
          eventName="diagnostico_click"
          eventParams={{ source: "sticky_bar" }}
          className="flex min-h-11 items-center justify-center rounded-xl bg-[linear-gradient(180deg,#3B82FF_0%,#2144FF_100%)] px-2 text-center text-sm font-extrabold text-white"
        >
          Diagnóstico
        </TrackedLink>
      </div>
    </div>
  );
}
