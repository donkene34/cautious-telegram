"use client";

import { useState, useEffect } from "react";

export default function ConsultantList({ onSelect }: { onSelect: (id: string) => void }) {
  const [consultants, setConsultants] = useState([]);
  const [search, setSearch] = useState("");

  async function fetchConsultants(query = "") {
    const res = await fetch(`/api/consultants${query ? `?search=${query}` : ""}`);
    const data = await res.json();
    setConsultants(data);
  }

  useEffect(() => {
    fetchConsultants();
  }, []);

  return (
    <div>
      <input
        type="text"
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          fetchConsultants(e.target.value);
        }}
        className="border p-2 rounded mb-4 w-full"
      />
      <table className="min-w-full bg-white border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Nom</th>
            <th className="border p-2">Rôle</th>
            <th className="border p-2">Compétences</th>
            <th className="border p-2">Tâches effectuées</th>
            <th className="border p-2">Voir tableau de bord</th>
          </tr>
        </thead>
        <tbody>
          {consultants.map((c: any) => (
            <tr key={c.id}>
              <td className="border p-2">{c.name}</td>
              <td className="border p-2">{c.role}</td>
              <td className="border p-2">{c.skills.map((s: any) => s.name).join(", ")}</td>
              <td className="border p-2">{c.tasks.length}</td>
              <td className="border p-2">
                <button
                  onClick={() => onSelect(c.id)}
                  className="bg-blue-500 text-white px-2 py-1 rounded"
                >
                  Ouvrir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
