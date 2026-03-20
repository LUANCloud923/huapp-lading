"use client";
import { motion } from "framer-motion";
import { ArrowRight, Star, Shield, TrendingUp, Zap } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

export default function Hero() {
  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative min-h-screen overflow-hidden bg-background">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute left-1/4 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-action/5 blur-[100px]" />
        <div className="absolute right-1/4 top-1/3 h-72 w-72 rounded-full bg-primary/8 blur-[80px]" />
      </div>

      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        {/* Badge pill */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-6 flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-action" />
          <span className="text-xs font-semibold uppercase tracking-widest text-primary-light">
            Ecossistema SaaS Automotivo
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="max-w-4xl text-center text-4xl font-black leading-[1.1] tracking-tight text-text-base sm:text-5xl lg:text-7xl"
        >
          O futuro dos{" "}
          <span className="relative inline-block">
            <span className="relative z-10 bg-gradient-to-r from-primary-light to-action bg-clip-text text-transparent">
              serviços automotivos
            </span>
            <span className="absolute inset-x-0 -bottom-1 h-px bg-gradient-to-r from-primary/50 to-action/50" />
          </span>{" "}
          é inteligente
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-6 max-w-2xl text-center text-base text-text-muted sm:text-xl"
        >
          HUapp conecta clientes e prestadores com IA de ranking, score de
          performance e dados em tempo real. Não é só marketplace — é tecnologia
          que transforma negócios.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo("#cta")}
            className="group flex items-center gap-2 rounded-2xl bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-glow transition-all hover:bg-primary-light hover:shadow-glow-strong"
          >
            Começar grátis
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => scrollTo("#companies")}
            className="rounded-2xl border border-white/10 bg-white/5 px-7 py-3.5 text-sm font-bold text-text-base backdrop-blur-sm transition-all hover:border-primary/30 hover:bg-white/[0.08]"
          >
            Ver empresas em destaque
          </button>
        </motion.div>

        {/* Trust signals */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-text-muted"
        >
          {[
            { icon: Star, text: "Score de performance real" },
            { icon: Shield, text: "Dados verificados" },
            { icon: TrendingUp, text: "Ranking dinâmico por IA" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-1.5">
              <Icon className="h-3.5 w-3.5 text-primary-light" />
              <span>{text}</span>
            </div>
          ))}
        </motion.div>

        {/* Floating mock dashboard */}
        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-20 w-full max-w-4xl"
        >
          <div className="relative rounded-3xl border border-white/[0.06] bg-surface shadow-glow-strong">
            {/* Window chrome */}
            <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3.5">
              <div className="h-3 w-3 rounded-full bg-red-500/60" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
              <div className="h-3 w-3 rounded-full bg-green-500/60" />
              <div className="ml-3 h-5 w-64 rounded-full bg-white/5" />
            </div>

            {/* Dashboard content mock */}
            <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-3">
              {[
                { label: "Agendamentos Hoje", value: "48", delta: "+12%", color: "text-action" },
                { label: "Receita do Mês", value: "R$ 24.8k", delta: "+18%", color: "text-emerald-400" },
                { label: "Score HUapp", value: "96", delta: "IA atualizado", color: "text-primary-light" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-white/5 bg-surface-2 p-4">
                  <p className="text-xs text-text-muted">{item.label}</p>
                  <p className={`mt-1 text-2xl font-bold ${item.color}`}>{item.value}</p>
                  <p className="mt-0.5 text-xs text-text-muted">{item.delta}</p>
                </div>
              ))}
            </div>

            {/* Chart area mock */}
            <div className="mx-5 mb-5 h-32 overflow-hidden rounded-xl border border-white/5 bg-surface-2">
              <div className="flex h-full items-end gap-2 p-4">
                {[40, 65, 48, 72, 55, 80, 62, 90, 75, 95, 68, 88].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: 0.8 + i * 0.05, duration: 0.4, ease: "easeOut" }}
                    style={{ height: `${h}%`, originY: 1 }}
                    className="flex-1 rounded-t bg-gradient-to-t from-primary to-primary-light opacity-80"
                  />
                ))}
              </div>
            </div>

            {/* Floating Zap badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -right-4 -top-4 flex items-center gap-2 rounded-2xl border border-primary/30 bg-surface px-3 py-2 shadow-glow"
            >
              <Zap className="h-4 w-4 text-primary-light" />
              <span className="text-xs font-semibold text-text-base">IA Score Ativo</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 -left-4 flex items-center gap-2 rounded-2xl border border-action/30 bg-surface px-3 py-2 shadow-glow-cyan"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-action" />
              <span className="text-xs font-semibold text-text-base">Dados em tempo real</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
