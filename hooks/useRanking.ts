"use client";
import { useState, useEffect } from "react";
import { fetchTopRanking } from "@/lib/api";
import type { RankingEntry } from "@/types";

export function useRanking() {
  const [data, setData] = useState<RankingEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTopRanking()
      .then(setData)
      .catch(() => setError("Erro ao carregar ranking"))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}
