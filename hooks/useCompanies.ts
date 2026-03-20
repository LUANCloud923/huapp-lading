"use client";
import { useState, useEffect } from "react";
import { fetchCompanyHighlights } from "@/lib/api";
import type { Company } from "@/types";

export function useCompanies() {
  const [data, setData] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCompanyHighlights()
      .then(setData)
      .catch(() => setError("Erro ao carregar empresas"))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}
