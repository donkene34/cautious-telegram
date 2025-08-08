"use client";

import useSWR from "swr";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function ProjectCharts() {
  const { data } = useSWR("/api/projects/stats", fetcher);

  if (!data) return <p>Chargement...</p>;

  const chartData = {
    labels: data.progress.map((p: any) => p.title),
    datasets: [
      {
        label: "Progression (%)",
        data: data.progress.map((p: any) => p.progress),
        backgroundColor: "rgba(54, 162, 235, 0.6)"
      }
    ]
  };

  return (
    <div className="bg-white p-4 rounded shadow mt-6">
      <h2 className="text-lg font-bold mb-4">Avancement des projets</h2>
      <Bar data={chartData} />
    </div>
  );
}
