"use client";
import { motion } from "framer-motion";
import { TrendingUp, Building2, CalendarCheck, Star } from "lucide-react";
import { useMetrics } from "@/hooks/useMetrics";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { SectionWrapper } from "@/components/shared/SectionWrapper";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function Metrics() {
  const { data, loading } = useMetrics();

  const stats = [
    {
      icon: CalendarCheck,
      label: "Agendamentos realizados",
      value: data?.totalBookings ?? 0,
      suffix: "+",
      color: "text-action",
      bg: "bg-action/10",
    },
    {
      icon: Building2,
      label: "Empresas ativas",
      value: data?.activeCompanies ?? 0,
      suffix: "+",
      color: "text-primary-light",
      bg: "bg-primary/10",
    },
    {
      icon: TrendingUp,
      label: "Crescimento mensal",
      value: data?.growth ?? 0,
      suffix: "%",
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      icon: Star,
      label: "Taxa de satisfação",
      value: data?.satisfactionRate ?? 0,
      suffix: "%",
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
    },
  ];

  return (
    <SectionWrapper id="platform" className="bg-background">
      {/* Section label */}
      <div className="mb-14 text-center">
        <span className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary-light">
          Plataforma em Números
        </span>
        <h2 className="text-3xl font-bold text-text-base sm:text-4xl lg:text-5xl">
          Resultados que falam{" "}
          <span className="bg-gradient-to-r from-primary-light to-action bg-clip-text text-transparent">
            por si
          </span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-text-muted">
          Dados em tempo real do ecossistema HUapp. Atualizados automaticamente conforme a plataforma cresce.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              className="relative group rounded-2xl border border-white/5 bg-surface p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-glow"
            >
              {/* Icon */}
              <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg}`}>
                <Icon className={`h-6 w-6 ${stat.color}`} />
              </div>

              {/* Value */}
              {loading ? (
                <div className="mx-auto mb-2 h-10 w-24 animate-pulse rounded-lg bg-white/5" />
              ) : (
                <p className={`text-4xl font-black ${stat.color}`}>
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
              )}

              {/* Label */}
              <p className="mt-2 text-sm text-text-muted">{stat.label}</p>

              {/* Glow hover decoration */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
