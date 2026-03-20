import axios from "axios";
import type { Company, PlatformMetrics, Comment, RankingEntry } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 8000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error("[HUapp API]", err?.message);
    return Promise.reject(err);
  }
);

export async function fetchCompanyHighlights(): Promise<Company[]> {
  const { data } = await api.get<Company[]>("/api/companies/highlights");
  return data;
}

export async function fetchPlatformMetrics(): Promise<PlatformMetrics> {
  const { data } = await api.get<PlatformMetrics>("/api/metrics/platform");
  return data;
}

export async function fetchRecentComments(): Promise<Comment[]> {
  const { data } = await api.get<Comment[]>("/api/comments/recent");
  return data;
}

export async function fetchTopRanking(): Promise<RankingEntry[]> {
  const { data } = await api.get<RankingEntry[]>("/api/ranking/top");
  return data;
}
