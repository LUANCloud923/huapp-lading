"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";
import { useComments } from "@/hooks/useComments";
import { SectionWrapper, SectionHeading } from "@/components/shared/SectionWrapper";

function CommentSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-white/5 bg-surface p-6">
      <div className="h-16 w-16 rounded-full bg-white/5" />
      <div className="mt-4 space-y-2">
        <div className="h-3 w-full rounded bg-white/5" />
        <div className="h-3 w-4/5 rounded bg-white/5" />
        <div className="h-3 w-3/5 rounded bg-white/5" />
      </div>
      <div className="mt-4 h-3 w-24 rounded bg-white/5" />
    </div>
  );
}

export default function Comments() {
  const { data, loading } = useComments();
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + data.length) % data.length);
  const next = () => setCurrent((c) => (c + 1) % data.length);

  return (
    <SectionWrapper id="comments" className="bg-surface/20">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <SectionHeading
        badge="Depoimentos Reais"
        title="O que dizem nossos parceiros"
        subtitle="Comentários reais de prestadores que transformaram seus negócios com o HUapp."
      />

      {loading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => <CommentSkeleton key={i} />)}
        </div>
      ) : (
        <>
          {/* Desktop grid */}
          <div className="hidden grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 md:grid">
            {data.map((comment, i) => (
              <motion.div
                key={comment.id ?? i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="relative flex flex-col rounded-2xl border border-white/5 bg-surface p-6 shadow-card transition-all duration-300 hover:border-primary/20 hover:shadow-glow"
              >
                <Quote className="mb-4 h-6 w-6 text-primary/40" />
                <p className="flex-1 text-sm leading-relaxed text-text-muted">
                  &ldquo;{comment.comment}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3">
                  {comment.avatar ? (
                    <Image
                      src={comment.avatar}
                      alt={comment.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                      unoptimized
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary-light">
                      {comment.name[0]}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-bold text-text-base">{comment.name}</p>
                    <p className="text-xs text-text-muted">
                      {comment.role} · {comment.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile carousel */}
          <div className="md:hidden">
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="rounded-2xl border border-white/5 bg-surface p-6"
                >
                  <Quote className="mb-4 h-6 w-6 text-primary/40" />
                  <p className="text-sm leading-relaxed text-text-muted">
                    &ldquo;{data[current]?.comment}&rdquo;
                  </p>
                  <div className="mt-5 flex items-center gap-3">
                    {data[current]?.avatar ? (
                      <Image
                        src={data[current].avatar!}
                        alt={data[current].name}
                        width={40}
                        height={40}
                        className="rounded-full"
                        unoptimized
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary-light">
                        {data[current]?.name[0]}
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-bold text-text-base">{data[current]?.name}</p>
                      <p className="text-xs text-text-muted">
                        {data[current]?.role} · {data[current]?.company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4 flex items-center justify-center gap-4">
              <button
                onClick={prev}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-surface text-text-muted transition-colors hover:text-text-base"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex gap-1.5">
                {data.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === current ? "w-5 bg-primary-light" : "w-1.5 bg-white/20"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-surface text-text-muted transition-colors hover:text-text-base"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </SectionWrapper>
  );
}
