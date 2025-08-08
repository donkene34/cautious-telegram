"use client";

import { useState, useEffect } from "react";
import { createTask } from "./actions";
import type { TaskStatus, Priority } from "@prisma/client";

export default function TaskForm({ projectId }: { projectId: string }) {
  const [status, setStatus] = useState<TaskStatus>("TODO");
  const [priority, setPriority] = useState<Priority>("MEDIUM");
  const [consultants, setConsultants] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/consultants")
      .then((res) => res.json())
      .then((data) => setConsultants(data));
  }, []);

  return (
    <form action={createTask} className="bg-white p-4 rounded shadow mb-4 grid gap-4 grid-cols-2">
      <input type="hidden" name="projectId" value={projectId} />

      <div className="flex flex-col">
        <label htmlFor="title">Titre de la tâche</label>
        <input
          id="title"
          type="text"
          name="title"
          className="border p-2 rounded"
          required
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="status">Statut</label>
        <select
          id="status"
          name="status"
          value={status}
          onChange={(e) => setStatus(e.target.value as TaskStatus)}
          className="border p-2 rounded"
        >
          <option value="TODO">À faire</option>
          <option value="IN_PROGRESS">En cours</option>
          <option value="DONE">Terminée</option>
        </select>
      </div>

      <div className="flex flex-col">
        <label htmlFor="priority">Priorité</label>
        <select
          id="priority"
          name="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className="border p-2 rounded"
        >
          <option value="LOW">Faible</option>
          <option value="MEDIUM">Moyenne</option>
          <option value="HIGH">Haute</option>
        </select>
      </div>

      <div className="flex flex-col">
        <label htmlFor="deadline">Date limite</label>
        <input id="deadline" type="date" name="deadline" className="border p-2 rounded" required />
      </div>

      {/* Assignation consultant */}
      <div className="flex flex-col col-span-2">
        <label htmlFor="consultantId">Assigner un consultant</label>
        <select id="consultantId" name="consultantId" className="border p-2 rounded">
          <option value="">Non assigné</option>
          {consultants.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.role})
            </option>
          ))}
        </select>
      </div>

      <div className="col-span-2">
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">
          Ajouter la tâche
        </button>
      </div>
    </form>
  );
}
