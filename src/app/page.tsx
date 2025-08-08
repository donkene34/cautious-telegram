import { prisma } from "@/lib/prisma";
import { Wallet, Briefcase, Users } from "lucide-react";
import FinanceCharts from "./finance/chart";

export default async function Dashboard() {
  const totalIncome = await prisma.financialOperation.aggregate({
    _sum: { amount: true },
    where: { type: "INCOME" }
  });

  const totalExpense = await prisma.financialOperation.aggregate({
    _sum: { amount: true },
    where: { type: "EXPENSE" }
  });

  const projectCount = await prisma.project.count();
  const consultantCount = await prisma.consultant.count();

  const recentOperations = await prisma.financialOperation.findMany({
    orderBy: { date: "desc" },
    take: 10
  });

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded shadow flex items-center gap-4">
          <Wallet className="text-green-500" size={32} />
          <div>
            <p className="text-sm text-gray-500">Revenus</p>
            <p className="text-xl font-bold">{totalIncome._sum.amount || 0} €</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded shadow flex items-center gap-4">
          <Wallet className="text-red-500" size={32} />
          <div>
            <p className="text-sm text-gray-500">Dépenses</p>
            <p className="text-xl font-bold">{totalExpense._sum.amount || 0} €</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded shadow flex items-center gap-4">
          <Briefcase className="text-blue-500" size={32} />
          <div>
            <p className="text-sm text-gray-500">Projets</p>
            <p className="text-xl font-bold">{projectCount}</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded shadow flex items-center gap-4">
          <Users className="text-purple-500" size={32} />
          <div>
            <p className="text-sm text-gray-500">Consultants</p>
            <p className="text-xl font-bold">{consultantCount}</p>
          </div>
        </div>
      </div>

      {/* Graphiques Finances */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-lg font-bold mb-4">Aperçu financier</h2>
        <FinanceCharts data={recentOperations} />
      </div>
    </div>
  );
}
