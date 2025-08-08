"use client";

import { Bar } from "react-chartjs-2";

export default function CompareConsultants({ consultants }: { consultants: any[] }) {
  const labels = consultants.map(c => c.name);
  const tasksDone = consultants.map(c => c.tasks.filter((t: any) => t.status === "DONE").length);

  const data = {
    labels,
    datasets: [
      {
        label: "Tâches terminées",
        data: tasksDone,
        backgroundColor: "#4ade80"
      }
    ]
  };

  return (
    <div className="bg-white p-4 rounded shadow mt-8">
      <h2 className="text-lg font-bold mb-4">Comparatif inter-consultants</h2>
      <Bar data={data} />
    </div>
  );
}
