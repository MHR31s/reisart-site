"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  MapPin,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
  UserRound,
} from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import BrowserFrame from "@/components/BrowserFrame";
import HeroForm from "@/components/HeroForm";
import { trackEvent } from "@/lib/gtag";

const whatsappLink =
  "https://wa.me/5519991392850?text=Ol%C3%A1,%20quero%20solicitar%20um%20diagn%C3%B3stico%20estrat%C3%A9gico%20para%20minha%20empresa.";

const garantias = [
  { icon: ShieldCheck, texto: "Diagnóstico sem custo" },
  { icon: UserRound, texto: "Atendimento direto com o fundador" },
  { icon: MapPin, texto: "Agência de Piracicaba/SP" },
];

const VIDEO_TITULO = "Reisart Marketing Digital — do invisível ao inevitável";

function Player() {
  const jaTocou = useRef(false);

  return (
    <video
      className="block aspect-video w-full bg-black"
      controls
      playsInline
      preload="none"
      poster="/video/reisart-apresentacao-16x9.jpg"
      aria-label={VIDEO_TITULO}
      onPlay={() => {
        if (jaTocou.current) return;
        jaTocou.current = true;
        trackEvent("video_play", { video_title: VIDEO_TITULO, formato: "16x9" });
      }}
      onEnded={() =>
        trackEvent("video_complete", { video_title: VIDEO_TITULO, formato: "16x9" })
      }
    >
      <source src="/video/reisart-apresentacao-16x9.mp4" type="video/mp4" />
      <track
        src="/video/reisart-apresentacao.pt-BR.vtt"
        kind="captions"
        srcLang="pt-BR"
        label="Português"
      />
      Seu navegador não suporta vídeo.
    </video>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#05070D]">
      <div className="absolute inset-0 premium-grid opacity-70" />
      <div className="pointer-events-none absolute -left-40 top-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(33,68,255,0.28)_0%,transparent_68%)] blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/4 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(59,130,255,0.22)_0%,transparent_70%)] blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pb-16 pt-36 sm:pt-40 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-20 lg:pt-44">
        {/* Coluna esquerda — uma só ideia + CTAs */}
        <div className="lg:col-span-5 lg:pt-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#2144FF]/35 bg-[#2144FF]/10 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#2144FF] shadow-[0_0_12px_#2144FF]" />
            <span className="text-xs font-semibold tracking-[0.04em] text-[#BFDBFE] sm:text-sm">
              Agência de marketing digital em Piracicaba/SP
            </span>
          </div>

          <h1 className="display mt-7 text-[2.9rem] leading-[0.98] text-white sm:text-7xl lg:text-[4.6rem]">
            Marketing digital para empresas locais{" "}
            <span className="gradient-text">serem encontradas e escolhidas.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-[#C3D0DE]">
            Sites, Google, tráfego pago, redes sociais e automações com IA para
            empresas de Piracicaba e região, com atendimento direto do
            fundador.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href="/diagnostico"
              eventName="diagnostico_click"
              eventParams={{ source: "hero" }}
              className="premium-button !min-h-14 !px-8 !text-base"
            >
              Solicitar diagnóstico gratuito
              <ArrowUpRight size={18} />
            </TrackedLink>
            <TrackedLink
              href={whatsappLink}
              eventName="whatsapp_click"
              eventParams={{ location: "hero" }}
              target="_blank"
              rel="noopener noreferrer"
              className="premium-button-secondary !min-h-14 !px-7 !text-base"
            >
              <MessageCircle size={18} />
              Falar no WhatsApp
            </TrackedLink>
          </div>

          <ul className="mt-10 grid gap-3 text-sm text-[#B8C8D8] sm:grid-cols-3">
            {garantias.map(({ icon: Icon, texto }) => (
              <li key={texto} className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.05]">
                  <Icon size={17} className="text-[#2144FF]" />
                </span>
                <span className="leading-5">{texto}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Coluna central — logo oficial + vídeo em moldura de navegador */}
        <div className="relative lg:col-span-4">
          <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,255,0.35)_0%,transparent_70%)] blur-3xl" />
          <div className="relative flex flex-col items-center">
            <Image
              src="/logo.png"
              alt="Reisart Marketing Digital"
              width={575}
              height={434}
              priority
              className="h-auto w-56 object-contain drop-shadow-[0_0_28px_rgba(59,130,255,0.45)] sm:w-64"
            />

            <div className="relative mt-8 w-full">
              <BrowserFrame className="w-full" url="reisartmkd.com.br">
                <Player />
              </BrowserFrame>
              <div className="glass float-slow absolute -right-2 -top-5 z-20 hidden items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl sm:flex">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366]/25">
                  <MessageCircle size={18} className="text-[#5CE38B]" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">Nova conversa</p>
                  <p className="text-xs text-[#A9BBD0]">chegando no WhatsApp</p>
                </div>
              </div>
            </div>

            <p className="mt-6 max-w-md text-center text-sm leading-6 text-[#9AA8B6]">
              <strong className="font-extrabold text-white">
                Do invisível ao inevitável.
              </strong>{" "}
              Em 21 segundos, o que a gente faz pelo seu negócio: estratégia,
              performance e crescimento.
            </p>
          </div>
        </div>

        {/* Coluna direita — card de proposta gratuita (vidro futurista) */}
        <div className="lg:col-span-3">
          <div className="hud-frame neon-pulse relative overflow-hidden rounded-3xl border border-[#2144FF]/40 bg-[#0B1638]/80 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.5)] backdrop-blur-xl lg:sticky lg:top-32">
            <span className="scan-line" aria-hidden="true" />
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#93C5FD]">
              Proposta gratuita
            </p>
            <h2 className="display mt-3 text-2xl text-white">
              Quero uma proposta gratuita
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#B8C4D6]">
              Preencha e receba a primeira leitura do seu negócio.
            </p>

            <div className="mt-5">
              <HeroForm />
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2144FF]/25">
                <TrendingUp size={17} className="text-[#BFDBFE]" />
              </span>
              <p className="text-xs leading-5 text-[#C7D2DE]">
                <strong className="text-white">Case dentista:</strong> +101,3%
                de visualizações no Instagram.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
