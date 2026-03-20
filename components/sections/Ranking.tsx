"use client";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Award } from "lucide-react";
import Image from "next/image";
import { useRanking } from "@/hooks/useRanking";
import { SectionWrapper, SectionHeading } from "@/components/shared/SectionWrapper";
import { Badge } from "@/components/shared/Badge";

const positionStyles: Record<number, { bg: string; text: string; label: string }> = {
  1: { bg: "bg-yellow-400", text: "text-[#0A0A0A]", label: "🥇" },
  2: { bg: "bg-slate-400", text: "text-[#0A0A0A]", label: "🥈" },
  3: { bg: "bg-amber-600", text: "text-white", label: "🥉" },
};

function RankingSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="animate-pulse flex items-center gap-4 rounded-xl border border-white/5 bg-surface p-4">
          <div className="h-8 w-8 rounded-lg bg-white/5" />
          <div className="h-8 w-8 rounded-full bg-white/5" />
          <div className="flex-1 space-y-1.5">
            <div className="h-3 w-2/5 rounded bg-white/5" />
            <div className="h-2.5 w-1/4 rounded bg-white/5" />
          </div>
          <div className="h-8 w-16 rounded-lg bg-white/5" />
        </div>
      ))}
    </div>
  );
}

export default function Ranking() {
  const { data, loading } = useRanking();

  return (
    <SectionWrapper id="ranking" className="bg-background">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 bottom-0 h-80 w-[600px] -translate-x-1/2 rounded-full bg-primary/5 blur-[100px]" />
      </div>

      <SectionHeading
        badge="Ranking Dinâmico"
        title="Top empresas do ecossistema"
        subtitle="Atualizado diariamente pela nossa IA com base em desempenho real, avaliações e engajamento dos clientes."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* Gold card — top 1 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-2"
        >
          {!loading && data[0] && (
            <div className="relative overflow-hidden rounded-3xl border border-yellow-400/20 bg-gradient-to-br from-yellow-400/10 to-surface p-6 shadow-[0_0_40px_rgba(250,204,21,0.1)]">
              <div className="mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-yellow-400" />
                <span className="text-sm font-bold text-yellow-400">Líder da Plataforma</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-2xl border-2 border-yellow-400/30">
                  <Image src={data[0].image ?? ""} alt={data[0].name} fill className="object-cover" unoptimized />
                </div>
                <div>
                  <h3 className="text-xl font-black text-text-base">{data[0].name}</h3>
                  <p className="text-sm text-text-muted">{data[0].location}</p>
                  <Badge variant="default" className="mt-1 border-yellow-400/20 text-yellow-400">{data[0].category}</Badge>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/5 p-3 text-center">
                  <p className="text-2xl font-black text-yellow-400">{data[0].score}</p>
                  <p className="text-xs text-text-muted">Score HUapp</p>
                </div>
                <div className="rounded-xl bg-white/5 p-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <TrendingUp className="h-4 w-4 text-emerald-400" />
                    <p className="text-2xl font-black text-emerald-400">+{data[0].growth}%</p>
                  </div>
                  <p className="text-xs text-text-muted">Crescimento</p>
                </div>
              </div>

              {/* Score bar */}
              <div className="mt-4">
                <div className="h-2 overflow-hidden rounded-full bg-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${data[0].score}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-amber-300"
                  />
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Full list */}
        <div className="lg:col-span-3">
          {loading ? (
            <RankingSkeleton />
          ) : (
            <div className="space-y-3">
              {data.map((entry, i) => {
                const posStyle = positionStyles[entry.position];
                return (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.4 }}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-4 rounded-xl border border-white/5 bg-surface px-4 py-3.5 transition-all hover:border-primary/20 hover:shadow-glow"
                  >
                    {/* Position */}
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black ${
                        posStyle
                          ? `${posStyle.bg} ${posStyle.text}`
                          : "bg-surface-2 text-text-muted"
                      }`}
                    >
                      {entry.position <= 3 ? posStyle.label : entry.position}
                    </div>

                    {/* Avatar */}
                    <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full">
                      <Image src={entry.image ?? ""} alt={entry.name} fill className="object-cover" unoptimized />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-sm font-semibold text-text-base">{entry.name}</p>
                      <p className="text-xs text-text-muted">{entry.location}</p>
                    </div>

                    {/* Score */}
                    <div className="text-right">
                      <p className="text-sm font-bold text-primary-light">{entry.score}</p>
                      <div className={`flex items-center justify-end gap-0.5 text-xs ${entry.growth >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                        {entry.growth >= 0 ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {Math.abs(entry.growth)}%
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}
