import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const data = await prisma.financialOperation.findMany();

  const monthlyStats: Record<string, { income: number; expense: number }> = {};
  const categoryStats: Record<string, number> = {};

  data.forEach((op: { type: string; amount: number; category: string; date: Date }) => {
    const dateObj = new Date(op.date);
    const month = `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, "0")}`;

    if (!monthlyStats[month]) {
      monthlyStats[month] = { income: 0, expense: 0 };
    }
    if (op.type === "INCOME") {
      monthlyStats[month].income += op.amount;
    } else {
      monthlyStats[month].expense += op.amount;
    }

    categoryStats[op.category] = (categoryStats[op.category] || 0) + op.amount;
  });

  return NextResponse.json({
    monthly: Object.entries(monthlyStats).map(([month, vals]) => ({ month, ...vals })),
    categories: Object.entries(categoryStats).map(([category, value]) => ({ category, value })),
  });
}
