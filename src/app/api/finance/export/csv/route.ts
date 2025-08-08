import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const type = searchParams.get("type");
  const minAmount = searchParams.get("minAmount");
  const maxAmount = searchParams.get("maxAmount");
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");
  const account = searchParams.get("account");

  const filters: any = {};
  if (type) filters.type = type;
  if (account) filters.account = account;
  if (minAmount || maxAmount) {
    filters.amount = {};
    if (minAmount) filters.amount.gte = parseFloat(minAmount);
    if (maxAmount) filters.amount.lte = parseFloat(maxAmount);
  }
  if (startDate || endDate) {
    filters.date = {};
    if (startDate) filters.date.gte = new Date(startDate);
    if (endDate) filters.date.lte = new Date(endDate);
  }

  const operations = await prisma.financialOperation.findMany({
    where: filters,
    orderBy: { date: "asc" }
  });

  const headers = ["Date", "Type", "Catégorie", "Compte", "Montant", "Note"];
  const rows = operations.map(op => [
    op.date.toISOString().split("T")[0],
    op.type,
    op.category,
    op.account,
    op.amount.toString(),
    op.note ?? ""
  ]);

  const csvContent = [headers, ...rows]
    .map(row => row.map(value => `"${value}"`).join(","))
    .join("\n");

  return new NextResponse(csvContent, {
    status: 200,
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": "attachment; filename=finance_export.csv"
    }
  });
}
