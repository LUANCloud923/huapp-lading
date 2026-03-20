"use client";
import { motion } from "framer-motion";
import { Search, CalendarCheck, Bell, Star, MapPin, ArrowRight } from "lucide-react";
import { SectionWrapper } from "@/components/shared/SectionWrapper";

const features = [
  { icon: Search, text: "Busca inteligente por serviço e localização" },
  { icon: CalendarCheck, text: "Agendamento em poucos segundos" },
  { icon: Bell, text: "Notificações e confirmações automáticas" },
  { icon: Star, text: "Avaliações verificadas pós-serviço" },
];

export default function ClientApp() {
  return (
    <SectionWrapper id="client-app" className="bg-surface/20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="mb-4 inline-block rounded-full border border-action/30 bg-action/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-action">
            App Cliente
          </span>
          <h2 className="text-3xl font-bold text-text-base sm:text-4xl lg:text-5xl">
            Agendar nunca foi{" "}
            <span className="bg-gradient-to-r from-action to-primary-light bg-clip-text text-transparent">
              tão simples
            </span>
          </h2>
          <p className="mt-4 text-text-muted">
            O cliente encontra os melhores prestadores da cidade, compara scores, lê avaliações reais e agenda em segundos — tudo em um único app.
          </p>

          <div className="mt-8 space-y-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.text} className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-action/10">
                    <Icon className="h-4 w-4 text-action" />
                  </div>
                  <span className="text-sm text-text-base">{f.text}</span>
                </div>
              );
            })}
          </div>

          <button className="mt-8 flex items-center gap-2 rounded-xl border border-action/30 bg-action/10 px-5 py-2.5 text-sm font-semibold text-action transition-all hover:bg-action/20">
            Ver demonstração
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>

        {/* Phone mock */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="relative w-64"
          >
            {/* Phone frame */}
            <div className="overflow-hidden rounded-[2.5rem] border-[6px] border-surface-2 bg-surface shadow-glow-cyan">
              {/* Status bar */}
              <div className="flex items-center justify-between bg-surface-2 px-5 py-2 text-xs text-text-muted">
                <span>09:41</span>
                <div className="mx-auto h-4 w-20 rounded-full bg-[#0A0A0A]" />
                <span>●●●</span>
              </div>

              {/* App content */}
              <div className="bg-[#0A0A0A] px-4 pb-6 pt-4">
                <p className="text-xs text-text-muted">Olá, Lucas 👋</p>
                <p className="text-sm font-bold text-text-base">Agendar serviço</p>

                {/* Search bar */}
                <div className="mt-3 flex items-center gap-2 rounded-xl bg-surface px-3 py-2">
                  <Search className="h-3.5 w-3.5 text-text-muted" />
                  <span className="text-xs text-text-muted">Lavagem, detailing…</span>
                </div>

                {/* Near companies */}
                <p className="mt-4 text-xs font-semibold text-text-muted">Perto de você</p>
                <div className="mt-2 space-y-2">
                  {[
                    { name: "Elite Car Wash", score: 96, dist: "0.8km" },
                    { name: "Shine Lab", score: 95, dist: "1.2km" },
                    { name: "AutoStar", score: 93, dist: "2.1km" },
                  ].map((c) => (
                    <div
                      key={c.name}
                      className="flex items-center justify-between rounded-lg bg-surface p-2.5"
                    >
                      <div>
                        <p className="text-xs font-semibold text-text-base">{c.name}</p>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-2.5 w-2.5 text-text-muted" />
                          <span className="text-[10px] text-text-muted">{c.dist}</span>
                        </div>
                      </div>
                      <span className="rounded-lg bg-primary/20 px-2 py-0.5 text-[10px] font-bold text-primary-light">
                        {c.score}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA button */}
                <button className="mt-4 w-full rounded-xl bg-action py-2.5 text-xs font-bold text-[#0A0A0A]">
                  Agendar agora
                </button>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -right-6 top-12 rounded-xl border border-emerald-500/30 bg-surface px-2.5 py-1.5 text-[10px] font-bold text-emerald-400 shadow-card">
              ✓ Confirmado
            </div>
          </motion.div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
