"use client";

import { useState } from "react";
import { PlusSquare } from "lucide-react";
import { createOperation } from "./actions";
import { accounts, expenseCategories, incomeCategories } from "@/lib/finance-options";

export default function FinanceForm() {
  const [categories, setCategories] = useState(incomeCategories);

  return (
    <form
      action={createOperation}
      className="bg-white p-4 rounded shadow mb-6 grid gap-4 grid-cols-2"
    >
      {/* Type */}
      <div className="flex flex-col">
        <label htmlFor="type" className="text-sm font-medium text-gray-700 mb-1">
          Type d’opération
        </label>
        <select
          id="type"
          name="type"
          className="border p-2 rounded"
          onChange={(e) => {
            setCategories(e.target.value === "INCOME" ? incomeCategories : expenseCategories);
          }}
        >
          <option value="INCOME">Entrée (Revenu)</option>
          <option value="EXPENSE">Sortie (Dépense)</option>
        </select>
      </div>

      {/* Montant */}
      <div className="flex flex-col">
        <label htmlFor="amount" className="text-sm font-medium text-gray-700 mb-1">
          Montant
        </label>
        <input
          id="amount"
          name="amount"
          type="number"
          placeholder="Ex: 1500"
          className="border p-2 rounded"
          required
        />
      </div>

      {/* Catégorie */}
      <div className="flex flex-col">
        <label htmlFor="category" className="text-sm font-medium text-gray-700 mb-1">
          Catégorie
        </label>
        <select
          id="category"
          name="category"
          className="border p-2 rounded"
          required
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Compte */}
      <div className="flex flex-col">
        <label htmlFor="account" className="text-sm font-medium text-gray-700 mb-1">
          Compte
        </label>
        <select
          id="account"
          name="account"
          className="border p-2 rounded"
          required
        >
          {accounts.map((acc) => (
            <option key={acc} value={acc}>{acc}</option>
          ))}
        </select>
      </div>

      {/* Date */}
      <div className="flex flex-col">
        <label htmlFor="date" className="text-sm font-medium text-gray-700 mb-1">
          Date de l’opération
        </label>
        <input
          id="date"
          name="date"
          type="date"
          className="border p-2 rounded"
          required
        />
      </div>

      {/* Note */}
      <div className="flex flex-col col-span-2">
        <label htmlFor="note" className="text-sm font-medium text-gray-700 mb-1">
          Note (optionnelle)
        </label>
        <input
          id="note"
          name="note"
          placeholder="Ex: Facture #2025-003 Client Dupont"
          className="border p-2 rounded"
        />
      </div>

      {/* Bouton */}
      <div className="col-span-2">
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-green-600 text-white p-2 rounded hover:bg-green-700 transition"
        >
          <PlusSquare /> Ajouter l’opération
        </button>
      </div>
    </form>
  );
}
