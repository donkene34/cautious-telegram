"use client";

import { Line, Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  ArcElement,
  BarElement,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function FinanceCharts({ data }: { data: any[] }) {
  // 📌 1. Évolution de la trésorerie
  const sortedData = [...data].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  let cumulative = 0;
  const balances = sortedData.map(op => {
    cumulative += op.type === "INCOME" ? op.amount : -op.amount;
    return cumulative;
  });

  const lineData = {
    labels: sortedData.map(op => new Date(op.date).toLocaleDateString()),
    datasets: [
      {
        label: "Trésorerie (€)",
        data: balances,
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.2)",
        fill: true
      }
    ]
  };

  // 📌 2. Revenus vs Dépenses
  const totalIncome = data.filter(op => op.type === "INCOME").reduce((sum, op) => sum + op.amount, 0);
  const totalExpense = data.filter(op => op.type === "EXPENSE").reduce((sum, op) => sum + op.amount, 0);

  const barData = {
    labels: ["Revenus", "Dépenses"],
    datasets: [
      {
        label: "Montants (€)",
        data: [totalIncome, totalExpense],
        backgroundColor: ["#4ade80", "#f87171"]
      }
    ]
  };

  // 📌 3. Répartition par catégorie (TOUTES les catégories)
  const allCategories = data.reduce((acc: any, op) => {
    acc[op.category] = (acc[op.category] || 0) + op.amount;
    return acc;
  }, {});

  const pieData = {
    labels: Object.keys(allCategories),
    datasets: [
      {
        data: Object.values(allCategories),
        backgroundColor: [
          "#f87171", "#fb923c", "#facc15", "#4ade80", "#60a5fa", "#a78bfa", "#f472b6", "#34d399", "#c084fc", "#fcd34d"
        ]
      }
    ]
  };

  return (
    <div className="grid grid-cols-3 gap-4 mt-8">
      {/* Évolution de la trésorerie */}
      <div className="bg-white p-4 rounded shadow col-span-3 dark:bg-transparent">
        <h2 className="text-lg font-bold mb-4">Évolution de la trésorerie</h2>
        <Line data={lineData} />
      </div>

      {/* Revenus vs Dépenses */}
      <div className="bg-white p-4 rounded shadow col-span-2 dark:bg-transparent">
        <h2 className="text-lg font-bold mb-4">Revenus vs Dépenses</h2>
        <Bar data={barData} />
      </div>

      {/* Répartition par catégorie */}
      <div className="bg-white p-4 rounded shadow col-span-1 dark:bg-transparent">
        <h2 className="text-lg font-bold mb-4">Répartition par catégorie</h2>
        <Pie data={pieData} />
      </div>
    </div>
  );
}
