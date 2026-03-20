import { NextResponse } from "next/server";
import type { Comment } from "@/types";

const comments: Comment[] = [
  {
    id: "1",
    name: "Carlos Silva",
    comment:
      "Agora tenho controle total da minha agenda. O painel do HUapp é incrivelmente intuitivo e os relatórios me ajudam a tomar decisões melhores.",
    company: "Auto Clean",
    role: "Sócio-fundador",
    avatar: "https://i.pravatar.cc/80?img=11",
  },
  {
    id: "2",
    name: "Fernanda Oliveira",
    comment:
      "O score de performance transformou minha visibilidade na plataforma. Em 3 meses, minha receita aumentou 40%. O sistema de IA realmente funciona.",
    company: "Elite Car Wash",
    role: "Proprietária",
    avatar: "https://i.pravatar.cc/80?img=5",
  },
  {
    id: "3",
    name: "Rafael Mendes",
    comment:
      "O ranking dinâmico é justo e transparente. Conseguimos subir para o top 5 da cidade focando na qualidade do serviço. Recomendo 100%.",
    company: "VIP Detailing",
    role: "Gerente Operacional",
    avatar: "https://i.pravatar.cc/80?img=12",
  },
  {
    id: "4",
    name: "Ana Beatriz Costa",
    comment:
      "Meus clientes adoram a experiência. Conseguem agendar em segundos, recebem confirmação automática e o processo todo ficou muito mais profissional.",
    company: "Shine Lab",
    role: "CEO",
    avatar: "https://i.pravatar.cc/80?img=9",
  },
  {
    id: "5",
    name: "Thiago Almeida",
    comment:
      "Integrei o HUapp ao meu negócio em menos de um dia. O suporte é rápido e a plataforma nunca caiu. É o padrão que eu esperava.",
    company: "AutoZen Premium",
    role: "Fundador",
    avatar: "https://i.pravatar.cc/80?img=15",
  },
];

export async function GET() {
  await new Promise((r) => setTimeout(r, 70));
  return NextResponse.json(comments);
}
