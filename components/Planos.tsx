"use client";

import {
  Bot,
  CheckCircle2,
  Crown,
  Rocket,
  TrendingUp,
} from "lucide-react";
import { trackLeadConversion } from "@/lib/conversions";
import FadeIn from "@/components/FadeIn";

const planos = [
  {
    nome: "Plano 1 – Básico",
    slug: "basico",
    preco: "R$ 597",
    subtitulo: "Comece a ser visto no digital.",
    objetivo:
      "Criar presença digital e começar a atrair o público certo.",
    ideal:
      "Empresas pequenas, negócios locais e marcas que estão começando no digital.",
    destaque: "Primeiro passo",
    icon: Rocket,
    topicos: [
      "Campanhas em Google Ads ou Meta Ads",
      "Planejamento de conteúdo básico",
      "Posts e stories mensais",
      "Anúncios otimizados para WhatsApp",
      "Relatório mensal com principais resultados",
    ],
  },
  {
    nome: "Plano 2 – Crescimento",
    slug: "crescimento",
    preco: "R$ 1.497",
    subtitulo: "Mais canais trabalhando juntos.",
    objetivo:
      "Fortalecer a marca e atrair mais contatos com campanhas e conteúdo em conjunto.",
    ideal:
      "Empresas que já vendem e querem organizar o crescimento.",
    destaque: "Recomendado",
    recomendado: true,
    icon: TrendingUp,
    topicos: [
      "Gestão de Instagram e Google Meu Negócio",
      "Google Ads e Meta Ads em conjunto",
      "Remarketing para quem já demonstrou interesse",
      "Relatórios mensais de desempenho",
      "Reunião estratégica mensal",
    ],
  },
  {
    nome: "Plano 3 – Escala",
    slug: "escala",
    preco: "R$ 2.497",
    subtitulo: "Presença forte na sua região.",
    objetivo:
      "Investir mais em anúncios e otimização para ganhar espaço na sua região.",
    ideal:
      "Empresas que querem investir mais forte em tráfego e acompanhamento.",
    destaque: "Crescimento regional",
    icon: Crown,
    topicos: [
      "Tráfego pago avançado com públicos estratégicos",
      "Otimização constante de campanhas",
      "Funis de conversão completos",
      "Testes A/B e ajustes contínuos",
      "Conteúdo de autoridade e bastidores",
    ],
  },
  {
    nome: "Plano 4 – Presença Total",
    slug: "presenca-total",
    preco: "R$ 6.000",
    subtitulo: "Tecnologia, automação e dados no seu atendimento.",
    objetivo:
      "Unir tecnologia, automação e dados para organizar e acelerar o atendimento.",
    ideal:
      "Empresas que já têm demanda e querem automatizar o atendimento e ter presença digital completa.",
    destaque: "Tecnologia e IA",
    icon: Bot,
    topicos: [
      "Sites e landing pages profissionais",
      "Automações e chatbots de atendimento",
      "Agentes de IA para vendas e suporte",
      "Relatórios e inteligência de dados",
    ],
  },
];

export default function Planos() {
  return (
    <section
      id="planos"
      className="bg-[#FFFFFF] px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="section-kicker justify-center text-[#2144FF]">
            /// 07 · Planos Reisart
          </p>
          <h2 className="display mt-5 text-4xl text-[#0B1638] md:text-6xl">
            Escolha o nível de presença do{" "}
            <span className="gradient-text-light">momento da sua empresa.</span>
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#4A5878]">
            Do primeiro passo digital à tecnologia, automação e inteligência de
            dados, cada plano organiza estratégia, conteúdo, tráfego e
            acompanhamento.
          </p>
          <p className="mt-4 text-sm font-semibold text-[#4A5878]">
            Valores mensais de gestão; verba de anúncios à parte.
          </p>
        </FadeIn>

        <div className="-mx-6 mt-16 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-6 pb-6 pt-5 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0 lg:pt-0">
          {planos.map((plano, i) => {
            const Icon = plano.icon;
            const isRecomendado = plano.recomendado;

            return (
              <FadeIn key={plano.nome} delay={i * 80} className="w-[84vw] max-w-sm shrink-0 snap-center lg:w-auto lg:max-w-none">
                <article
                  className={[
                    "relative flex h-full flex-col rounded-3xl p-7 transition-all duration-300",
                    isRecomendado
                      ? "bg-[linear-gradient(160deg,#3B82FF_0%,#2144FF_100%)] text-[#FFFFFF] shadow-[0_30px_70px_rgba(33,68,255,0.45)] lg:-translate-y-4 lg:pb-11 lg:pt-10"
                      : "border border-[#CBD5EE] bg-white text-[#0B1638] shadow-[0_10px_30px_rgba(33,68,255,0.06)] hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(33,68,255,0.14)]",
                  ].join(" ")}
                >
                  {isRecomendado && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#2144FF] shadow-lg">
                      Mais escolhido
                    </span>
                  )}

                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={[
                        "flex h-12 w-12 items-center justify-center rounded-2xl",
                        isRecomendado ? "bg-[#FFFFFF]/10" : "bg-[#DBEAFE]",
                      ].join(" ")}
                    >
                      <Icon
                        className={isRecomendado ? "text-[#FFFFFF]" : "text-[#2144FF]"}
                        size={22}
                        strokeWidth={1.8}
                      />
                    </span>
                    {!isRecomendado && (
                      <span className="rounded-full bg-[#DBEAFE] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#2144FF]">
                        {plano.destaque}
                      </span>
                    )}
                  </div>

                  <h3 className="display mt-7 text-3xl">{plano.nome}</h3>

                  <p
                    className={[
                      "mt-3 text-sm font-bold leading-6",
                      isRecomendado ? "text-[#FFFFFF]" : "text-[#2144FF]",
                    ].join(" ")}
                  >
                    {plano.subtitulo}
                  </p>

                  <p
                    className={[
                      "display mt-5 text-4xl",
                      isRecomendado ? "text-[#FFFFFF]" : "text-[#0B1638]",
                    ].join(" ")}
                  >
                    {plano.preco}
                    <span
                      className={[
                        "ml-1 text-base font-bold",
                        isRecomendado ? "text-[#FFFFFF]/80" : "text-[#4A5878]",
                      ].join(" ")}
                    >
                      /mês
                    </span>
                  </p>

                  <p
                    className={[
                      "mt-4 text-sm leading-7",
                      isRecomendado ? "text-[#FFFFFF]" : "text-[#4A5878]",
                    ].join(" ")}
                  >
                    {plano.objetivo}
                  </p>

                  <ul
                    className={[
                      "mt-6 space-y-3 border-t pt-6",
                      isRecomendado ? "border-[#FFFFFF]/15" : "border-[#E3E9F7]",
                    ].join(" ")}
                  >
                    {plano.topicos.map((topico) => (
                      <li
                        key={topico}
                        className={[
                          "flex gap-3 text-sm leading-6",
                          isRecomendado ? "text-[#FFFFFF]" : "text-[#2A3960]",
                        ].join(" ")}
                      >
                        <CheckCircle2
                          className={[
                            "mt-0.5 shrink-0",
                            isRecomendado ? "text-[#FFFFFF]" : "text-[#2144FF]",
                          ].join(" ")}
                          size={16}
                        />
                        <span>{topico}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-7">
                    <p
                      className={[
                        "text-xs leading-6",
                        isRecomendado ? "text-[#FFFFFF]" : "text-[#6B7A99]",
                      ].join(" ")}
                    >
                      <strong
                        className={isRecomendado ? "text-[#FFFFFF]" : "text-[#2A3960]"}
                      >
                        Ideal para:
                      </strong>{" "}
                      {plano.ideal}
                    </p>

                    <a
                      href="/diagnostico"
                      onClick={() =>
                        trackLeadConversion({
                          content_name: "solicitar_diagnostico",
                          plano: plano.slug,
                          source: "planos",
                        })
                      }
                      className={[
                        "mt-5 inline-flex w-full items-center justify-center rounded-xl px-4 py-3.5 text-sm font-extrabold transition",
                        isRecomendado
                          ? "bg-[#0B1638] text-white hover:shadow-[0_10px_28px_rgba(0,0,0,0.35)]"
                          : "bg-[#0B1638] text-white hover:bg-[#2144FF]",
                      ].join(" ")}
                    >
                      Solicitar diagnóstico gratuito
                    </a>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn>
          <div className="mx-auto mt-16 flex max-w-4xl flex-col items-center justify-between gap-5 rounded-3xl border border-[#CBD5EE] bg-white p-7 text-center shadow-[0_10px_30px_rgba(33,68,255,0.06)] md:flex-row md:text-left">
            <p className="max-w-xl text-base leading-7 text-[#3B4A6B]">
              <strong className="text-[#0B1638]">Não sabe qual plano escolher?</strong>{" "}
              O diagnóstico define prioridade, canais e ritmo de execução para a
              sua empresa agora.
            </p>
            <a
              href="/diagnostico"
              onClick={() =>
                trackLeadConversion({
                  content_name: "solicitar_diagnostico",
                  source: "planos",
                })
              }
              className="premium-button shrink-0"
            >
              Solicitar diagnóstico
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
