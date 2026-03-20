"use client";
import { motion } from "framer-motion";
import { Brain, BarChart3, Zap, Target, ArrowRight } from "lucide-react";
import { SectionWrapper, SectionHeading } from "@/components/shared/SectionWrapper";

const flowSteps = [
  {
    icon: BarChart3,
    title: "Dados de Performance",
    desc: "Coleta de agendamentos, avaliações, cancelamentos e tempo de resposta em tempo real.",
    color: "text-action",
    bg: "bg-action/10",
    border: "border-action/20",
  },
  {
    icon: Brain,
    title: "Motor de IA",
    desc: "Nosso algoritmo processa mais de 20 variáveis para calcular o Score e posição no ranking.",
    color: "text-primary-light",
    bg: "bg-primary/10",
    border: "border-primary/20",
  },
  {
    icon: Target,
    title: "Score Dinâmico",
    desc: "Score de 0–100 atualizado diariamente. Reflete a saúde real do negócio.",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20",
  },
  {
    icon: Zap,
    title: "Recomendação Automática",
    desc: "Clientes são redirecionados para as empresas mais relevantes por localização e score.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
];

function ScoreGauge({ score }: { score: number }) {
  const angle = (score / 100) * 180 - 90;
  return (
    <div className="relative mx-auto flex h-48 w-48 items-end justify-center">
      <svg viewBox="0 0 100 55" className="absolute w-full" fill="none">
        {/* Track */}
        <path
          d="M 10 50 A 40 40 0 0 1 90 50"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Progress */}
        <motion.path
          d="M 10 50 A 40 40 0 0 1 90 50"
          stroke="url(#scoreGrad)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="130"
          initial={{ strokeDashoffset: 130 }}
          whileInView={{ strokeDashoffset: 130 - (score / 100) * 130 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
        />
        <defs>
          <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6C5CE7" />
            <stop offset="100%" stopColor="#00D4FF" />
          </linearGradient>
        </defs>
      </svg>
      {/* Needle */}
      <motion.div
        className="absolute bottom-0 left-1/2 h-16 w-0.5 origin-bottom rounded-full bg-gradient-to-t from-primary to-action"
        style={{ marginLeft: "-1px" }}
        initial={{ rotate: -90 }}
        whileInView={{ rotate: angle }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
      />
      {/* Center */}
      <div className="relative z-10 mb-2 text-center">
        <p className="text-3xl font-black text-text-base">{score}</p>
        <p className="text-xs text-text-muted">Score HUapp</p>
      </div>
    </div>
  );
}

export default function AISystem() {
  return (
    <SectionWrapper id="ai-system" className="bg-background">
      {/* Ambient */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <SectionHeading
        badge="IA + Score"
        title="Inteligência que transforma dados em vantagem competitiva"
        subtitle="O HUapp não é um simples marketplace. É um sistema de recomendação que valoriza quem realmente entrega resultados."
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        {/* Flow cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
          className="space-y-4"
        >
          {flowSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                variants={{
                  hidden: { opacity: 0, x: -30 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
                }}
                className={`flex items-start gap-4 rounded-2xl border ${step.border} bg-surface p-5 transition-all hover:shadow-glow`}
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${step.bg}`}>
                  <Icon className={`h-5 w-5 ${step.color}`} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-text-muted">PASSO {i + 1}</span>
                    <ArrowRight className="h-3 w-3 text-text-muted" />
                  </div>
                  <h3 className="mt-0.5 text-sm font-bold text-text-base">{step.title}</h3>
                  <p className="mt-1 text-sm text-text-muted">{step.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Score visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <div className="w-full rounded-3xl border border-white/5 bg-surface p-8 text-center shadow-glow">
            <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-text-muted">
              Score em Tempo Real
            </p>
            <ScoreGauge score={92} />

            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { label: "Avaliações", value: "4.9", color: "text-yellow-400" },
                { label: "Pontualidade", value: "98%", color: "text-emerald-400" },
                { label: "Retorno", value: "87%", color: "text-action" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl bg-surface-2 p-3">
                  <p className={`text-lg font-bold ${item.color}`}>{item.value}</p>
                  <p className="mt-0.5 text-xs text-text-muted">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-3">
              <p className="text-xs text-text-muted">
                <span className="font-semibold text-primary-light">IA atualiza</span> o score diariamente com base em desempenho real
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
