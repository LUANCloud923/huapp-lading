"use client";
import { motion } from "framer-motion";
import { Monitor, TrendingUp, DollarSign, Users, Calendar } from "lucide-react";
import { SectionWrapper, SectionHeading } from "@/components/shared/SectionWrapper";

const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
const chartData = [38, 52, 45, 68, 72, 84, 78, 92, 88, 96, 90, 100];

export default function Dashboard() {
  return (
    <SectionWrapper id="dashboard" className="bg-surface/20">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-action/5 blur-[100px]" />
      </div>

      <SectionHeading
        badge="Painel Web"
        title="Dashboard completo para decisões inteligentes"
        subtitle="Visualize dados consolidados, compare períodos e acompanhe o crescimento do seu negócio em tempo real."
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="overflow-hidden rounded-3xl border border-white/[0.06] bg-surface shadow-glow"
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-3 border-b border-white/5 bg-surface-2 px-5 py-3">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500/60" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
            <div className="h-3 w-3 rounded-full bg-green-500/60" />
          </div>
          <div className="flex h-6 flex-1 items-center gap-1.5 rounded-lg bg-white/5 px-3">
            <Monitor className="h-3 w-3 text-text-muted" />
            <span className="text-xs text-text-muted">app.huapp.com.br/dashboard</span>
          </div>
        </div>

        <div className="p-5 lg:p-8">
          {/* KPI row */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { icon: DollarSign, label: "Receita Total", value: "R$ 48.2k", delta: "+18%", color: "text-emerald-400", bg: "bg-emerald-500/10" },
              { icon: Calendar, label: "Agendamentos", value: "1.240", delta: "+12%", color: "text-action", bg: "bg-action/10" },
              { icon: TrendingUp, label: "Score Médio", value: "91.4", delta: "+3.2", color: "text-primary-light", bg: "bg-primary/10" },
              { icon: Users, label: "Clientes Ativos", value: "864", delta: "+22%", color: "text-yellow-400", bg: "bg-yellow-500/10" },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div key={kpi.label} className="rounded-xl border border-white/5 bg-surface-2 p-4">
                  <div className={`mb-2 flex h-8 w-8 items-center justify-center rounded-lg ${kpi.bg}`}>
                    <Icon className={`h-4 w-4 ${kpi.color}`} />
                  </div>
                  <p className={`text-xl font-bold ${kpi.color}`}>{kpi.value}</p>
                  <p className="text-xs text-text-muted">{kpi.label}</p>
                  <p className="mt-0.5 text-xs font-semibold text-emerald-400">{kpi.delta} este mês</p>
                </div>
              );
            })}
          </div>

          {/* Chart */}
          <div className="mt-6 rounded-xl border border-white/5 bg-surface-2 p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-semibold text-text-base">Crescimento de Receita (12 meses)</p>
              <span className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-xs font-bold text-emerald-400">
                +34% anual
              </span>
            </div>
            <div className="flex h-40 items-end gap-1.5">
              {chartData.map((value, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-1">
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * i, duration: 0.5, ease: "easeOut" }}
                    style={{ height: `${value}%`, originY: 1 }}
                    className="w-full rounded-t-lg bg-gradient-to-t from-primary to-primary-light opacity-90 transition-opacity hover:opacity-100"
                  />
                  <span className="hidden text-[9px] text-text-muted sm:block">{months[i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ranking preview */}
          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Recent */}
            <div className="rounded-xl border border-white/5 bg-surface-2 p-4">
              <p className="mb-3 text-sm font-semibold text-text-base">Agendamentos Recentes</p>
              <div className="space-y-2">
                {[
                  { name: "João Pereira", service: "Lavagem Premium", time: "Há 5 min", status: "Confirmado" },
                  { name: "Ana Costa", service: "Detailing Completo", time: "Há 12 min", status: "Em andamento" },
                  { name: "Roberto Lima", service: "Polimento", time: "Há 30 min", status: "Concluído" },
                ].map((a) => (
                  <div key={a.name} className="flex items-center justify-between rounded-lg bg-surface px-3 py-2">
                    <div>
                      <p className="text-xs font-semibold text-text-base">{a.name}</p>
                      <p className="text-[10px] text-text-muted">{a.service} · {a.time}</p>
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        a.status === "Confirmado"
                          ? "bg-action/10 text-action"
                          : a.status === "Em andamento"
                          ? "bg-yellow-500/10 text-yellow-400"
                          : "bg-emerald-500/10 text-emerald-400"
                      }`}
                    >
                      {a.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Score breakdown */}
            <div className="rounded-xl border border-white/5 bg-surface-2 p-4">
              <p className="mb-3 text-sm font-semibold text-text-base">Composição do Score</p>
              <div className="space-y-3">
                {[
                  { label: "Qualidade do serviço", pct: 96 },
                  { label: "Tempo de resposta", pct: 88 },
                  { label: "Taxa de comparecimento", pct: 94 },
                  { label: "Avaliações positivas", pct: 92 },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="mb-1 flex justify-between text-xs text-text-muted">
                      <span>{item.label}</span>
                      <span className="font-semibold text-text-base">{item.pct}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-primary to-action"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
