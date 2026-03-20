import { NextResponse } from "next/server";
import type { PlatformMetrics } from "@/types";

const metrics: PlatformMetrics = {
  totalBookings: 12480,
  activeCompanies: 247,
  growth: 34,
  satisfactionRate: 97,
};

export async function GET() {
  await new Promise((r) => setTimeout(r, 60));
  return NextResponse.json(metrics);
}
