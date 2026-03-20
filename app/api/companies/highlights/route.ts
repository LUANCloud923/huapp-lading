import { NextResponse } from "next/server";
import type { Company } from "@/types";

const highlights: Company[] = [
  {
    id: "1",
    name: "Elite Car Wash",
    rating: 4.9,
    score: 96,
    location: "Brasília, DF",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    category: "Lavagem",
  },
  {
    id: "2",
    name: "AutoStar Detailing",
    rating: 4.8,
    score: 93,
    location: "São Paulo, SP",
    image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=400&q=80",
    category: "Detailing",
  },
  {
    id: "3",
    name: "VIP Motors",
    rating: 4.7,
    score: 91,
    location: "Rio de Janeiro, RJ",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&q=80",
    category: "Revisão",
  },
  {
    id: "4",
    name: "Clean Drive",
    rating: 4.8,
    score: 90,
    location: "Curitiba, PR",
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=400&q=80",
    category: "Lavagem",
  },
  {
    id: "5",
    name: "AutoZen Premium",
    rating: 4.6,
    score: 88,
    location: "Belo Horizonte, MG",
    image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=400&q=80",
    category: "Detailing",
  },
  {
    id: "6",
    name: "Shine Lab",
    rating: 4.9,
    score: 95,
    location: "Porto Alegre, RS",
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=400&q=80",
    category: "Polimento",
  },
];

export async function GET() {
  await new Promise((r) => setTimeout(r, 80));
  return NextResponse.json(highlights);
}
