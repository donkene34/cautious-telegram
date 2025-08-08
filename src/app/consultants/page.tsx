"use client";

import { useState, useEffect } from "react";
import ConsultantForm from "./ConsultantForm";
import ConsultantList from "./ConsultantList";
import ConsultantDashboard from "./Dashboard";
import CompareConsultants from "./Compare";

export default function ConsultantsPage() {
  const [consultants, setConsultants] = useState<any[]>([]);
  const [selectedConsultant, setSelectedConsultant] = useState<any>(null);

  // 📌 Charger tous les consultants
  async function fetchConsultants(search: string = "") {
    const res = await fetch(`/api/consultants${search ? `?search=${search}` : ""}`);
    const data = await res.json();
    setConsultants(data);
    if (selectedConsultant) {
      const updated = data.find((c: any) => c.id === selectedConsultant.id);
      setSelectedConsultant(updated || null);
    }
  }

  useEffect(() => {
    fetchConsultants();
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Gestion des consultants</h1>

      {/* Formulaire d'ajout */}
      <ConsultantForm />

      {/* Liste avec recherche */}
      <ConsultantList
        onSelect={(id: string) => {
          const c = consultants.find((c) => c.id === id);
          setSelectedConsultant(c);
        }}
      />

      {/* Tableau de bord du consultant sélectionné */}
      {selectedConsultant && (
        <ConsultantDashboard consultant={selectedConsultant} />
      )}

      {/* Comparatif inter-consultants */}
      {consultants.length > 1 && (
        <CompareConsultants consultants={consultants} />
      )}
    </div>
  );
}
