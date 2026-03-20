import { NextResponse } from "next/server";
import type { RankingEntry } from "@/types";

const ranking: RankingEntry[] = [
  {
    id: "1",
    position: 1,
    name: "Elite Car Wash",
    score: 96,
    growth: 12,
    location: "Brasília, DF",
    category: "Lavagem",
    image: "https://i.pravatar.cc/40?img=1",
  },
  {
    id: "2",
    position: 2,
    name: "Shine Lab",
    score: 95,
    growth: 18,
    location: "Porto Alegre, RS",
    category: "Polimento",
    image: "https://i.pravatar.cc/40?img=2",
  },
  {
    id: "3",
    position: 3,
    name: "AutoStar Detailing",
    score: 93,
    growth: 9,
    location: "São Paulo, SP",
    category: "Detailing",
    image: "https://i.pravatar.cc/40?img=3",
  },
  {
    id: "4",
    position: 4,
    name: "VIP Motors",
    score: 91,
    growth: 22,
    location: "Rio de Janeiro, RJ",
    category: "Revisão",
    image: "https://i.pravatar.cc/40?img=4",
  },
  {
    id: "5",
    position: 5,
    name: "Clean Drive",
    score: 90,
    growth: 7,
    location: "Curitiba, PR",
    category: "Lavagem",
    image: "https://i.pravatar.cc/40?img=5",
  },
  {
    id: "6",
    position: 6,
    name: "AutoZen Premium",
    score: 88,
    growth: 15,
    location: "Belo Horizonte, MG",
    category: "Detailing",
    image: "https://i.pravatar.cc/40?img=6",
  },
  {
    id: "7",
    position: 7,
    name: "Speed Clean",
    score: 86,
    growth: 5,
    location: "Salvador, BA",
    category: "Lavagem",
    image: "https://i.pravatar.cc/40?img=7",
  },
  {
    id: "8",
    position: 8,
    name: "ProAuto Service",
    score: 85,
    growth: 11,
    location: "Fortaleza, CE",
    category: "Manutenção",
    image: "https://i.pravatar.cc/40?img=8",
  },
];

export async function GET() {
  await new Promise((r) => setTimeout(r, 75));
  return NextResponse.json(ranking);
}
