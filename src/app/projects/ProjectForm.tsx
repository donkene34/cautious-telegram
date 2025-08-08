"use client";

import { createProject } from "./actions";
import { PlusSquare } from "lucide-react";

export default function ProjectForm() {
  return (
    <form
      action={createProject}
      className="bg-white p-4 rounded shadow mb-6 grid gap-4 grid-cols-2"
    >
      <div className="flex flex-col">
        <label htmlFor="title" className="text-sm font-medium">Nom du projet</label>
        <input id="title" name="title" className="border p-2 rounded" required />
      </div>

      <div className="flex flex-col">
        <label htmlFor="client" className="text-sm font-medium">Client</label>
        <input id="client" name="client" className="border p-2 rounded" required />
      </div>

      <div className="flex flex-col col-span-2">
        <label htmlFor="description" className="text-sm font-medium">Description</label>
        <textarea id="description" name="description" className="border p-2 rounded" rows={3} />
      </div>

      <div className="flex flex-col">
        <label htmlFor="budget" className="text-sm font-medium">Budget (€)</label>
        <input id="budget" name="budget" type="number" className="border p-2 rounded" required />
      </div>

      <div className="flex flex-col">
        <label htmlFor="status" className="text-sm font-medium">Statut</label>
        <select id="status" name="status" className="border p-2 rounded">
          <option value="PLANNED">Planifié</option>
          <option value="ACTIVE">En cours</option>
          <option value="COMPLETED">Terminé</option>
        </select>
      </div>

      <div className="flex flex-col">
        <label htmlFor="startDate" className="text-sm font-medium">Date de début</label>
        <input id="startDate" name="startDate" type="date" className="border p-2 rounded" required />
      </div>

      <div className="flex flex-col">
        <label htmlFor="endDate" className="text-sm font-medium">Date de fin</label>
        <input id="endDate" name="endDate" type="date" className="border p-2 rounded" required />
      </div>

      <div className="col-span-2">
        <button type="submit" className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white p-2 rounded">
          <PlusSquare /> Ajouter le projet
        </button>
      </div>
    </form>
  );
}
