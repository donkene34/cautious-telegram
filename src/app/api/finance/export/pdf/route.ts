import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import PDFDocument from "pdfkit";
import getStream from "get-stream";
import path from "path";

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

  const doc = new PDFDocument({ margin: 30 });
  const fontPath = path.join(process.cwd(), "public", "fonts", "Roboto-Regular.ttf");
  doc.font(fontPath);

  doc.fontSize(18).text("Rapport Financier", { align: "center" });
  doc.moveDown();

  operations.forEach(op => {
    doc.fontSize(12).text(
      `${op.date.toLocaleDateString()} | ${op.type} | ${op.category} | ${op.account} | ${op.amount} € | ${op.note ?? ""}`
    );
  });

  doc.end();
  const pdfBuffer = await getStream.buffer(doc);

  return new NextResponse(pdfBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=finance_export.pdf"
    }
  });
}
