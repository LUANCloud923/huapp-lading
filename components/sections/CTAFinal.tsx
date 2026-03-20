"use client";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Zap } from "lucide-react";
import { SectionWrapper } from "@/components/shared/SectionWrapper";

const perks = [
  "Configure em menos de 10 minutos",
  "Sem taxa de adesão — comece grátis",
  "Suporte dedicado na integração",
  "Score de IA ativo imediatamente",
];

export default function CTAFinal() {
  return (
    <SectionWrapper id="cta" className="bg-background">
      {/* Ambient */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute left-1/4 bottom-0 h-72 w-72 rounded-full bg-action/5 blur-[80px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-surface to-surface p-8 text-center shadow-glow-strong sm:p-12 lg:p-16"
      >
        {/* Decorative lines */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-action/30 to-transparent" />

        {/* Icon */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-glow"
        >
          <Zap className="h-8 w-8 text-white" fill="white" />
        </motion.div>

        <h2 className="text-3xl font-black text-text-base sm:text-4xl lg:text-5xl">
          Pronto para entrar no{" "}
          <span className="bg-gradient-to-r from-primary-light to-action bg-clip-text text-transparent">
            futuro automotivo?
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base text-text-muted sm:text-lg">
          Junte-se a mais de{" "}
          <span className="font-semibold text-text-base">247 empresas</span>{" "}
          que já usam o HUapp para crescer com inteligência.
        </p>

        {/* Perks */}
        <div className="mx-auto mt-8 grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-2 text-left">
          {perks.map((perk) => (
            <div key={perk} className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span className="text-sm text-text-muted">{perk}</span>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button className="group flex items-center gap-2.5 rounded-2xl bg-primary px-8 py-4 text-base font-bold text-white shadow-glow transition-all hover:bg-primary-light hover:shadow-glow-strong">
            Cadastrar minha empresa
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
          <button className="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 text-base font-bold text-text-base backdrop-blur-sm transition-all hover:border-action/30 hover:bg-white/[0.08] hover:shadow-glow-cyan">
            Falar com a equipe
          </button>
        </div>

        <p className="mt-6 text-xs text-text-muted">
          Sem cartão de crédito · Configuração rápida · Cancele quando quiser
        </p>
      </motion.div>
    </SectionWrapper>
  );
}
