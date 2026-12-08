import type { ReactNode } from "react";

/**
 * Moldura de navegador no estilo dos sites do curso: barra superior com
 * os três pontos e endereço, tilt 3D que endireita no hover.
 * Apenas visual — não altera conteúdo.
 */
export default function BrowserFrame({
  children,
  url = "reisartmkd.com.br",
  className = "",
}: {
  children: ReactNode;
  url?: string;
  className?: string;
}) {
  return (
    <div
      className={`browser-frame overflow-hidden rounded-2xl border border-white/10 bg-[#171207] ${className}`}
    >
      <div className="browser-frame-bar" aria-hidden="true">
        <span className="browser-frame-dot bg-[#FF5F57]" />
        <span className="browser-frame-dot bg-[#FEBC2E]" />
        <span className="browser-frame-dot bg-[#28C840]" />
        <span className="browser-frame-url">{url}</span>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
