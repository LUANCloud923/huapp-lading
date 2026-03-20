"use client";
import { useState, useEffect } from "react";
import { fetchPlatformMetrics } from "@/lib/api";
import type { PlatformMetrics } from "@/types";

export function useMetrics() {
  const [data, setData] = useState<PlatformMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPlatformMetrics()
      .then(setData)
      .catch(() => setError("Erro ao carregar métricas"))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}
