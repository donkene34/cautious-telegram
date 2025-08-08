"use client";

import useSWR from "swr";
import type { Task } from "@prisma/client";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function TaskList({ projectId }: { projectId: string }) {
  const { data: tasks, mutate } = useSWR<Task[]>(
    `/api/tasks?projectId=${projectId}`,
    fetcher
  );

  if (!tasks) return <p>Chargement...</p>;
  if (tasks.length === 0) return <p>Aucune tâche pour ce projet.</p>;

  async function handleDelete(id: string) {
    await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    mutate();
  }

  return (
    <ul className="mt-4 space-y-2">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex justify-between items-center border p-2 rounded"
        >
          <span>{task.title} ({task.status}) — {task.priority}</span>
          <button
            onClick={() => handleDelete(task.id)}
            className="text-red-500 hover:underline"
          >
            Supprimer
          </button>
        </li>
      ))}
    </ul>
  );
}
