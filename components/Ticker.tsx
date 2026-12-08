import { Sparkles } from "lucide-react";

const itens = [
  "Tráfego Pago",
  "Google Meu Negócio",
  "Criação de Sites",
  "Redes Sociais",
  "Automação com IA",
  "Identidade Visual",
  "Produção de Conteúdo",
];

function Fila() {
  return (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {itens.map((item) => (
        <div key={item} className="flex items-center">
          <span className="px-8 text-sm font-extrabold uppercase tracking-[0.18em] text-[#FFFFFF] md:text-base">
            {item}
          </span>
          <Sparkles size={16} className="text-[#FFFFFF]/60" />
        </div>
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <div
      role="presentation"
      className="relative overflow-hidden bg-gradient-to-r from-[#2144FF] via-[#3B82FF] to-[#2144FF] py-4"
    >
      <div className="marquee marquee-fast">
        <Fila />
        <Fila />
      </div>
    </div>
  );
}
