"use client";
import { useState, useEffect } from "react";
import { fetchRecentComments } from "@/lib/api";
import type { Comment } from "@/types";

export function useComments() {
  const [data, setData] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchRecentComments()
      .then(setData)
      .catch(() => setError("Erro ao carregar comentários"))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}
