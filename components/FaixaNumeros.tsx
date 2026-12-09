import CountUp from "@/components/CountUp";
import FadeIn from "@/components/FadeIn";

/**
 * Faixa de números reais da Reisart (sem inventar nada):
 * - 9 marcas locais: contagem dos logos exibidos na faixa de marcas;
 * - +101,3% e 5,0: números autorizados do case Dra. Adilaine;
 * - 1 dia útil: prazo de resposta do diagnóstico, confirmado pelo Maycon.
 */
const numeros = [
  {
    valor: "9",
    rotulo: "marcas locais",
    detalhe: "que já passaram pela Reisart",
  },
  {
    valor: "+101,3%",
    rotulo: "de visualizações no Instagram",
    detalhe: "case Dra. Adilaine Guastalli",
  },
  {
    valor: "5,0",
    rotulo: "avaliação no Google",
    detalhe: "case Dra. Adilaine Guastalli",
  },
  {
    valor: "1",
    rotulo: "dia útil",
    detalhe: "para a primeira leitura do diagnóstico",
  },
];

export default function FaixaNumeros() {
  return (
    <section className="relative overflow-hidden bg-[#0B1638] px-6 py-16 md:py-20">
      <div className="premium-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(59,130,255,0.3)_0%,transparent_70%)] blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {numeros.map((numero, i) => (
          <FadeIn key={numero.rotulo} delay={i * 90}>
            <div className="hud-frame rounded-2xl border border-[#2144FF]/30 bg-[#05070D]/60 p-6 text-center backdrop-blur">
              <p className="display text-4xl text-white md:text-5xl">
                <span className="gradient-text">
                  <CountUp valor={numero.valor} />
                </span>
              </p>
              <p className="mt-3 text-sm font-extrabold leading-6 text-white">
                {numero.rotulo}
              </p>
              <p className="mt-1 text-xs leading-5 text-[#9AA8B6]">
                {numero.detalhe}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
