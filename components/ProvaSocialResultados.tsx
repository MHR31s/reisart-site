import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import CountUp from "@/components/CountUp";

const depoimentos = [
  {
    nome: "Fabinho Elétrica & Mecânica",
    contexto: "Oficina de elétrica e mecânica",
    logo: "/case-fabinho.png",
    escuro: true,
    texto:
      "“O lance que você faz pra mim é muito grande, irmão — eu nem tô conseguindo dar conta. Queria só visibilidade pra loja... e a clientela aumentou 30%.”",
    link: {
      href: "https://www.instagram.com/reel/DcCM1u6oWQP/",
      rotulo: "Ouvir o áudio original",
    },
  },
];

const caseAdilaine = {
  nome: "Dra. Adilaine Guastalli",
  contexto: "Odontologia · Piracicaba",
  logo: "/case-adilaine.png",
  texto:
    "Organização do Instagram e do Google do consultório — com os números autorizados pela cliente.",
  numeros: [
    {
      valor: "+101,3%",
      rotulo: "Visualizações no Instagram",
      detalhe: "4.064 views · 05/11–04/12/2026",
    },
    {
      valor: "770",
      rotulo: "Viewers no Instagram",
      detalhe: "+75,4% no período",
    },
    {
      valor: "734",
      rotulo: "Visualizações no Google",
      detalhe: "+7,4% · 263 interações",
    },
    {
      valor: "5,0",
      rotulo: "Avaliação no Google",
      detalhe: "3 avaliações · “dentista piracicaba” (57 buscas)",
    },
  ],
};

export default function ProvaSocialResultados() {
  return (
    <section id="resultados" className="relative overflow-hidden bg-[#0B1638] px-6 py-20 md:py-28">
      <div className="pointer-events-none absolute -right-40 -top-20 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(59,130,255,0.25)_0%,transparent_70%)] blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <FadeIn className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="section-kicker">/// 02 · Resultados comprovados</p>
            <h2 className="display mt-5 text-4xl text-white md:text-6xl">
              Resultado de{" "}
              <span className="gradient-text">quem contratou.</span>
            </h2>
          </div>
          <Link
            href="/cases"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#93C5FD] hover:text-white"
          >
            Ver todos os cases
            <ArrowRight size={16} />
          </Link>
        </FadeIn>

        <div className="-mx-6 mt-14 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-6 pb-4 lg:mx-auto lg:grid lg:max-w-7xl lg:grid-cols-2 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
          {depoimentos.map((depoimento, i) => (
            <FadeIn key={depoimento.nome} delay={i * 100} className="w-[84vw] max-w-sm shrink-0 snap-center lg:w-auto lg:max-w-none">
              <article className="no-surface flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.05] p-8 backdrop-blur">
                <Quote className="text-[#2144FF]" size={34} strokeWidth={1.5} />
                <p className="mt-5 flex-1 text-base leading-8 text-[#E4ECF7]">
                  {depoimento.texto}
                  {"link" in depoimento && depoimento.link ? (
                    <>
                      {" "}
                      <a
                        href={depoimento.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#93C5FD] hover:text-white"
                      >
                        {depoimento.link.rotulo} →
                      </a>
                    </>
                  ) : null}
                </p>
                <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                  <span
                    className={[
                      "flex h-14 w-20 shrink-0 items-center justify-center rounded-xl px-2",
                      "escuro" in depoimento && depoimento.escuro
                        ? "bg-[#05070D]"
                        : "bg-white",
                    ].join(" ")}
                  >
                    <Image
                      src={depoimento.logo}
                      alt=""
                      width={72}
                      height={40}
                      style={{ width: "auto", height: "auto" }}
                      loading="eager"
                      className="max-h-9 max-w-full object-contain"
                    />
                  </span>
                  <div>
                    <h3 className="font-extrabold text-white">
                      {depoimento.nome}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#9AA8B6]">
                      {depoimento.contexto}
                    </p>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}

          <FadeIn delay={100} className="w-[84vw] max-w-sm shrink-0 snap-center lg:w-auto lg:max-w-none">
            <article className="no-surface flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.05] p-8 backdrop-blur">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#93C5FD]">
                Case em destaque
              </p>
              <h3 className="mt-4 text-2xl font-extrabold text-white">
                {caseAdilaine.nome}
              </h3>
              <p className="mt-1 text-sm text-[#9AA8B6]">
                {caseAdilaine.contexto}
              </p>
              <p className="mt-5 text-base leading-8 text-[#E4ECF7]">
                {caseAdilaine.texto}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4">
                {caseAdilaine.numeros.map((numero) => (
                  <div
                    key={numero.rotulo}
                    className="rounded-2xl border border-white/10 bg-[#05070D]/60 p-4"
                  >
                    <p className="text-3xl font-extrabold">
                      <span className="gradient-text">
                        <CountUp valor={numero.valor} />
                      </span>
                    </p>
                    <p className="mt-2 text-xs font-bold leading-5 text-white">
                      {numero.rotulo}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#9AA8B6]">
                      {numero.detalhe}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                <span className="flex h-14 w-20 shrink-0 items-center justify-center rounded-xl bg-white px-2">
                  <Image
                    src={caseAdilaine.logo}
                    alt=""
                    width={72}
                    height={40}
                    style={{ width: "auto", height: "auto" }}
                    loading="eager"
                    className="max-h-9 max-w-full object-contain"
                  />
                </span>
                <div>
                  <Link
                    href="/cases/adilaine-guastalli"
                    className="font-bold text-[#93C5FD] hover:text-white"
                  >
                    Ver o case →
                  </Link>
                  <p className="mt-0.5 text-sm text-[#9AA8B6]">
                    Números autorizados pela cliente.
                  </p>
                </div>
              </div>
            </article>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
