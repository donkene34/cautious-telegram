import { prisma } from "@/lib/prisma";
import { deleteProject } from "./actions";
import { Trash2 } from "lucide-react";
import ProjectCharts from "./chart";
import ProjectForm from "./ProjectForm";

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Gestion des Projets</h1>

      <ProjectForm />

      <table className="min-w-full bg-white border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Nom</th>
            <th className="border p-2">Client</th>
            <th className="border p-2">Budget</th>
            <th className="border p-2">Statut</th>
            <th className="border p-2">Dates</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.id}>
              <td className="border p-2">{p.title}</td>
              <td className="border p-2">{p.client}</td>
              <td className="border p-2">{p.budget} €</td>
              <td className="border p-2">{p.status}</td>
              <td className="border p-2">
                {p.startDate.toLocaleDateString()} → {p.endDate.toLocaleDateString()}
              </td>
              <td className="border p-2 text-center">
                <form action={async () => { "use server"; await deleteProject(p.id); }}>
                  <button type="submit" className="text-red-500 hover:text-red-700">
                    <Trash2 />
                  </button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ProjectCharts />
    </div>
  );
}
