"use client";

import { useState, useEffect } from "react";
import FinanceSearch from "./FinanceSearch";
import FinanceCharts from "./chart";

export default function FinancePage() {
  const [operations, setOperations] = useState([]);
  const [query, setQuery] = useState("");

  async function fetchOperations(params: string = "") {
    setQuery(params);
    const res = await fetch(`/api/finance${params ? `?${params}` : ""}`);
    const data = await res.json();
    setOperations(data);
  }

  useEffect(() => {
    fetchOperations();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Gestion Financière</h1>

      {/* Boutons export */}
      <div className="flex gap-4 mb-4">
        <a
          href={`/api/finance/export/csv${query ? `?${query}` : ""}`}
          className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800"
        >
          Exporter CSV
        </a>
        <a
          href={`/api/finance/export/pdf${query ? `?${query}` : ""}`}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Exporter PDF
        </a>
      </div>

      {/* Recherche */}
      <FinanceSearch onSearch={(params) => fetchOperations(params)} />

      {/* Tableau */}
      <table className="min-w-full bg-white border mt-4">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Date</th>
            <th className="border p-2">Type</th>
            <th className="border p-2">Catégorie</th>
            <th className="border p-2">Compte</th>
            <th className="border p-2">Montant</th>
          </tr>
        </thead>
        <tbody>
          {operations.map((op: any) => (
            <tr key={op.id}>
              <td className="border p-2">{new Date(op.date).toLocaleDateString()}</td>
              <td className={`border p-2 ${op.type === "INCOME" ? "text-green-600" : "text-red-600"}`}>
                {op.type}
              </td>
              <td className="border p-2">{op.category}</td>
              <td className="border p-2">{op.account}</td>
              <td className="border p-2">{op.amount} €</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Graphiques filtrés */}
      <FinanceCharts data={operations} />
    </div>
  );
}
