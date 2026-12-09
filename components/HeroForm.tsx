"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { trackLeadConversion } from "@/lib/conversions";

const n8nWebhookUrl =
  "https://energeticflea-n8n.cloudfy.live/webhook/reisart-lead-site";

const objetivos = [
  "Aparecer mais",
  "Mais clientes",
  "Profissionalizar",
  "Automatizar",
];

const formatPhone = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  if (digits.length <= 2) {
    return digits;
  }

  if (digits.length <= 6) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  }

  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }

  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
};

/**
 * Mini-formulário de proposta gratuita do hero (lição 1 da análise dos
 * 10 melhores sites — SmartSites): 3 campos, mesma origem de lead do
 * formulário de diagnóstico (webhook n8n + WhatsApp).
 */
export default function HeroForm() {
  const [telefone, setTelefone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handlePhoneChange = (event: ChangeEvent<HTMLInputElement>) => {
    setTelefone(formatPhone(event.target.value));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const nome = String(formData.get("nome") || "").trim();
    const whatsapp = String(formData.get("whatsapp") || "").trim();
    const objetivo = String(formData.get("objetivo") || "").trim();

    const payload = {
      nome,
      empresa: "",
      telefone: whatsapp.replace(/\D/g, ""),
      instagram: "",
      servicoInteresse: objetivo,
      desafio: `Quero uma proposta gratuita (${objetivo || "objetivo não informado"})`,
      origem: "Site - Hero",
      status: "Lead",
    };

    const mensagem = [
      "Olá, Maycon! Quero uma proposta gratuita pelo site.",
      "",
      `Nome: ${nome || "Não informado"}`,
      `WhatsApp: ${whatsapp || "Não informado"}`,
      `Objetivo: ${objetivo || "Não informado"}`,
    ].join("\n");

    trackLeadConversion({
      content_name: "formulario_hero",
      source: "hero_proposta",
    });

    try {
      const response = await fetch(n8nWebhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Webhook respondeu com status ${response.status}`);
      }

      setFeedback({
        type: "success",
        message:
          "Dados enviados. Vamos abrir o WhatsApp para finalizar o contato.",
      });
      form.reset();
      setTelefone("");
    } catch (error) {
      console.error("Erro ao enviar lead do hero para o webhook do n8n:", error);
      setFeedback({
        type: "error",
        message:
          "Não foi possível enviar os dados agora, mas vamos abrir o WhatsApp para você continuar.",
      });
    } finally {
      setIsSubmitting(false);
      window.open(
        `https://wa.me/5519991392850?text=${encodeURIComponent(mensagem)}`,
        "_blank",
        "noopener,noreferrer",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3"
      aria-label="Solicitar proposta gratuita"
    >
      <input
        name="nome"
        type="text"
        placeholder="Seu nome"
        required
        autoComplete="name"
        className="premium-input"
      />

      <input
        name="whatsapp"
        type="tel"
        placeholder="WhatsApp com DDD"
        value={telefone}
        onChange={handlePhoneChange}
        required
        autoComplete="tel"
        inputMode="tel"
        className="premium-input"
      />

      <select
        name="objetivo"
        required
        defaultValue=""
        className="premium-input"
        aria-label="O que você quer alcançar?"
      >
        <option value="" disabled>
          O que você quer alcançar?
        </option>
        {objetivos.map((objetivo) => (
          <option key={objetivo} value={objetivo}>
            {objetivo}
          </option>
        ))}
      </select>

      {feedback && (
        <p
          className={`rounded-xl border px-4 py-3 text-sm leading-6 ${
            feedback.type === "success"
              ? "border-[#2144FF]/40 bg-[#2144FF]/10 text-[#DDE7F1]"
              : "border-[#DC2626]/50 bg-[#DC2626]/10 text-[#FCA5A5]"
          }`}
          role="status"
          aria-live="polite"
        >
          {feedback.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="premium-button w-full disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            Enviando...
            <Loader2 size={18} className="animate-spin" />
          </>
        ) : (
          <>
            Receber proposta gratuita
            <ArrowRight size={18} />
          </>
        )}
      </button>

      <p className="flex items-start gap-2 text-xs leading-5 text-[#9AA8B6]">
        <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#3B82FF]" />
        Respondemos em até 1 dia útil. Sem compromisso.
      </p>
    </form>
  );
}
