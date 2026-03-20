"use client";
import { motion } from "framer-motion";
import { CalendarDays, BarChart2, MessageSquare, TrendingUp, ArrowRight } from "lucide-react";
import { SectionWrapper } from "@/components/shared/SectionWrapper";

const features = [
  { icon: CalendarDays, text: "Gestão completa de agenda e horários" },
  { icon: BarChart2, text: "Relatórios de receita e desempenho" },
  { icon: MessageSquare, text: "Central de mensagens com clientes" },
  { icon: TrendingUp, text: "Acompanhamento do score em tempo real" },
];

export default function ProviderApp() {
  return (
    <SectionWrapper id="provider-app" className="bg-background">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        {/* Phone mock */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="order-2 flex justify-center lg:order-1"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
            className="relative w-64"
          >
            <div className="overflow-hidden rounded-[2.5rem] border-[6px] border-surface-2 bg-surface shadow-glow">
              {/* Status bar */}
              <div className="flex items-center justify-between bg-surface-2 px-5 py-2 text-xs text-text-muted">
                <span>09:41</span>
                <div className="mx-auto h-4 w-20 rounded-full bg-[#0A0A0A]" />
                <span>●●●</span>
              </div>

              <div className="bg-[#0A0A0A] px-4 pb-6 pt-4">
                <p className="text-xs text-text-muted">Elite Car Wash</p>
                <p className="text-sm font-bold text-text-base">Painel do Prestador</p>

                {/* KPIs */}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {[
                    { label: "Hoje", value: "12", color: "text-action" },
                    { label: "Score", value: "96", color: "text-primary-light" },
                    { label: "Receita", value: "R$840", color: "text-emerald-400" },
                    { label: "Avaliação", value: "4.9★", color: "text-yellow-400" },
                  ].map((k) => (
                    <div key={k.label} className="rounded-lg bg-surface p-2">
                      <p className={`text-sm font-bold ${k.color}`}>{k.value}</p>
                      <p className="text-[10px] text-text-muted">{k.label}</p>
                    </div>
                  ))}
                </div>

                {/* Upcoming */}
                <p className="mt-4 text-xs font-semibold text-text-muted">Próximos</p>
                <div className="mt-2 space-y-1.5">
                  {[
                    { time: "10:00", name: "João P.", service: "Lavagem completa" },
                    { time: "11:30", name: "Mariana L.", service: "Detailing" },
                  ].map((a) => (
                    <div key={a.time} className="flex items-center gap-2 rounded-lg bg-surface p-2">
                      <span className="w-8 text-[10px] text-action">{a.time}</span>
                      <div>
                        <p className="text-xs font-semibold text-text-base">{a.name}</p>
                        <p className="text-[10px] text-text-muted">{a.service}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Badge */}
            <div className="absolute -left-8 bottom-20 rounded-xl border border-primary/30 bg-surface px-2.5 py-1.5 text-[10px] font-bold text-primary-light shadow-card">
              🏆 Top 3 Brasília
            </div>
          </motion.div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="order-1 lg:order-2"
        >
          <span className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary-light">
            App Prestador
          </span>
          <h2 className="text-3xl font-bold text-text-base sm:text-4xl lg:text-5xl">
            Gerencie seu negócio{" "}
            <span className="bg-gradient-to-r from-primary-light to-action bg-clip-text text-transparent">
              com inteligência
            </span>
          </h2>
          <p className="mt-4 text-text-muted">
            O app do prestador centraliza agenda, finanças, comunicação e métricas de desempenho. Tudo que você precisa para crescer está aqui.
          </p>

          <div className="mt-8 space-y-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.text} className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-4 w-4 text-primary-light" />
                  </div>
                  <span className="text-sm text-text-base">{f.text}</span>
                </div>
              );
            })}
          </div>

          <button className="mt-8 flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary-light transition-all hover:bg-primary/20">
            Cadastrar minha empresa
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
