"use client";

import { useEffect, useRef, useState } from "react";

interface Parsed {
  prefix: string;
  suffix: string;
  value: number;
  decimals: number;
}

/** Extrai número, prefixo e sufixo de valores como "+101,3%", "770" ou "5,0". */
function parseValor(valor: string): Parsed {
  const match = valor.match(/^([^0-9]*)([0-9]+(?:[.,][0-9]+)?)(.*)$/);
  if (!match) return { prefix: "", suffix: "", value: 0, decimals: 0 };
  const [, prefix, num, suffix] = match;
  const decimals = num.includes(",") || num.includes(".")
    ? (num.split(/[.,]/)[1]?.length ?? 0)
    : 0;
  return { prefix, suffix, value: parseFloat(num.replace(",", ".")), decimals };
}

/**
 * Contador animado: conta de 0 até o valor quando entra na tela.
 * O valor final é exatamente o informado — só a animação é visual.
 * Respeita prefers-reduced-motion (mostra o valor final direto).
 */
export default function CountUp({
  valor,
  duration = 1400,
}: {
  valor: string;
  duration?: number;
}) {
  const { prefix, suffix, value, decimals } = parseValor(valor);
  const ref = useRef<HTMLSpanElement>(null);
  // Nasce com o valor final: o HTML estático/SEO mostra o número correto.
  // A animação (0 → valor) só acontece no cliente, ao entrar na tela.
  const [display, setDisplay] = useState(value);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      setStarted(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  useEffect(() => {
    if (!started) return;
    // Começa a contagem do zero só agora, com a seção já visível.
    setDisplay(0);
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, value, duration]);

  const formatted = display.toLocaleString("pt-BR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
