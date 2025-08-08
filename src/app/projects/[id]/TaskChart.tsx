"use client";

import useSWR from "swr";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import type { Task } from "@prisma/client";

ChartJS.register(ArcElement, Tooltip, Legend);

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function TaskChart({ projectId }: { projectId: string }) {
  const { data: tasks } = useSWR<Task[]>(
    `/api/tasks?projectId=${projectId}`,
    fetcher
  );

  if (!tasks) return <p>Chargement du graphique...</p>;
  if (tasks.length === 0) return <p>Aucune tâche pour générer un graphique.</p>;

  const counts = {
    TODO: tasks.filter((t) => t.status === "TODO").length,
    IN_PROGRESS: tasks.filter((t) => t.status === "IN_PROGRESS").length,
    DONE: tasks.filter((t) => t.status === "DONE").length
  };

  const data = {
    labels: ["À faire", "En cours", "Terminées"],
    datasets: [
      {
        data: [counts.TODO, counts.IN_PROGRESS, counts.DONE],
        backgroundColor: ["#f87171", "#fbbf24", "#34d399"]
      }
    ]
  };

  return (
    <div className="bg-white p-4 rounded shadow mt-6">
      <h2 className="text-lg font-bold mb-4">Avancement des tâches</h2>
      <Pie data={data} />
    </div>
  );
}
