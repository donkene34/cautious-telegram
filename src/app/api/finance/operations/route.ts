// app/api/finance/operations/route.ts

import { NextResponse } from "next/server";
import prisma  from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "all";

  const whereClause = {
    label: { contains: search, mode: "insensitive" },
    ...(category !== "all" && { category: category }),
  };

  try {
    // Obtenir les opérations et les agrégats en une seule requête
    const [operations, aggregates] = await prisma.$transaction([
      prisma.financialOperation.findMany({
        where: whereClause,
        orderBy: {
          date: 'desc',
        },
      }),
      prisma.financialOperation.groupBy({
        by: ['type'],
        _sum: {
          amount: true,
        },
        where: whereClause,
      }),
    ]);

    const totalIncome = aggregates.find(agg => agg.type === 'INCOME')?._sum.amount || 0;
    const totalExpense = aggregates.find(agg => agg.type === 'EXPENSE')?._sum.amount || 0;

    return NextResponse.json({
      operations,
      totalIncome,
      totalExpense,
    });

  } catch (error) {
    console.error("Erreur API /api/finance/operations:", error);
    return new NextResponse(
      JSON.stringify({ error: "Impossible de récupérer les données financières." }),
      { status: 500 }
    );
  }
}