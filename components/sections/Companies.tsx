"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Star, TrendingUp } from "lucide-react";
import { useCompanies } from "@/hooks/useCompanies";
import { SectionWrapper, SectionHeading } from "@/components/shared/SectionWrapper";
import { Badge } from "@/components/shared/Badge";

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

function CompanySkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-white/5 bg-surface">
      <div className="h-44 rounded-t-2xl bg-white/5" />
      <div className="p-5">
        <div className="h-4 w-3/4 rounded bg-white/5" />
        <div className="mt-2 h-3 w-1/2 rounded bg-white/5" />
        <div className="mt-4 flex gap-2">
          <div className="h-6 w-16 rounded-full bg-white/5" />
          <div className="h-6 w-20 rounded-full bg-white/5" />
        </div>
      </div>
    </div>
  );
}

export default function Companies() {
  const { data, loading } = useCompanies();

  return (
    <SectionWrapper id="companies" className="bg-surface/30">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-primary/5 blur-[100px]" />
      </div>

      <SectionHeading
        badge="Empresas em Destaque"
        title="As melhores avaliadas da plataforma"
        subtitle="Ranking atualizado em tempo real com base em dados reais de performance, avaliações e engajamento."
      />

      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <CompanySkeleton key={i} />
          ))}
        </div>
      ) : (
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {data.map((company) => (
            <motion.div
              key={company.id}
              variants={cardVariant}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-surface shadow-card transition-all duration-300 hover:border-primary/30 hover:shadow-glow"
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={company.image}
                  alt={company.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />

                {/* Score badge */}
                <div className="absolute right-3 top-3 flex items-center gap-1 rounded-xl border border-primary/40 bg-surface/90 px-2.5 py-1 backdrop-blur-sm">
                  <TrendingUp className="h-3 w-3 text-primary-light" />
                  <span className="text-xs font-bold text-primary-light">Score {company.score}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-base font-bold text-text-base">{company.name}</h3>

                <div className="mt-1 flex items-center gap-1 text-text-muted">
                  <MapPin className="h-3.5 w-3.5" />
                  <span className="text-xs">{company.location}</span>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <Badge variant="purple">{company.category}</Badge>
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-semibold text-text-base">{company.rating}</span>
                  </div>
                </div>

                {/* Score bar */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-text-muted">
                    <span>Score HUapp</span>
                    <span className="font-semibold text-primary-light">{company.score}/100</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${company.score}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                      className="h-full rounded-full bg-gradient-to-r from-primary to-action"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </SectionWrapper>
  );
}
