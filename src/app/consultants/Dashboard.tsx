"use client";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function ConsultantDashboard({ consultant }: { consultant: any }) {
  const tasks = consultant.tasks;

  const estimatedTimes = tasks.map((t: any) => t.estimatedTime || 0);
  const actualTimes = tasks.map((t: any) => t.actualTime || 0);

  const data = {
    labels: tasks.map((t: any) => t.title),
    datasets: [
      {
        label: "Temps estimé (h)",
        data: estimatedTimes,
        backgroundColor: "#60a5fa"
      },
      {
        label: "Temps réel (h)",
        data: actualTimes,
        backgroundColor: "#f87171"
      }
    ]
  };

  return (
    <div className="bg-white p-4 rounded shadow mt-4">
      <h2 className="text-lg font-bold mb-4">Performance de {consultant.name}</h2>
      <Bar data={data} />
    </div>
  );
}
