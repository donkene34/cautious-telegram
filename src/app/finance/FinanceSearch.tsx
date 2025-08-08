"use client";

import { useState } from "react";

export default function FinanceSearch({ onSearch }: { onSearch: (params: string) => void }) {
  const [type, setType] = useState("");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [account, setAccount] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();

    if (type) params.append("type", type);
    if (minAmount) params.append("minAmount", minAmount);
    if (maxAmount) params.append("maxAmount", maxAmount);
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);
    if (account) params.append("account", account);

    onSearch(params.toString());
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-4 grid grid-cols-6 gap-4">
      <div>
        <label className="block text-sm font-medium">Type</label>
        <select value={type} onChange={(e) => setType(e.target.value)} className="border p-2 rounded w-full">
          <option value="">Tous</option>
          <option value="INCOME">Revenu</option>
          <option value="EXPENSE">Dépense</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium">Montant min (€)</label>
        <input type="number" value={minAmount} onChange={(e) => setMinAmount(e.target.value)} className="border p-2 rounded w-full" />
      </div>

      <div>
        <label className="block text-sm font-medium">Montant max (€)</label>
        <input type="number" value={maxAmount} onChange={(e) => setMaxAmount(e.target.value)} className="border p-2 rounded w-full" />
      </div>

      <div>
        <label className="block text-sm font-medium">Date début</label>
        <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="border p-2 rounded w-full" />
      </div>

      <div>
        <label className="block text-sm font-medium">Date fin</label>
        <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="border p-2 rounded w-full" />
      </div>

      <div>
        <label className="block text-sm font-medium">Compte</label>
        <input type="text" value={account} onChange={(e) => setAccount(e.target.value)} className="border p-2 rounded w-full" />
      </div>

      <div className="col-span-6">
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded w-full">Rechercher</button>
      </div>
    </form>
  );
}
