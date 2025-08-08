"use client";

import { createConsultant } from "./actions";

export default function ConsultantForm() {
  return (
    <form action={createConsultant} className="bg-white p-4 rounded shadow grid grid-cols-2 gap-4 mb-4">
      <div>
        <label>Nom</label>
        <input type="text" name="name" className="border p-2 rounded w-full" required />
      </div>
      <div>
        <label>Email</label>
        <input type="email" name="email" className="border p-2 rounded w-full" required />
      </div>
      <div>
        <label>Téléphone</label>
        <input type="text" name="phone" className="border p-2 rounded w-full" />
      </div>
      <div>
        <label>Rôle</label>
        <input type="text" name="role" className="border p-2 rounded w-full" required />
      </div>
      <div className="col-span-2">
        <label>Compétences (séparées par virgule)</label>
        <input type="text" name="skills" className="border p-2 rounded w-full" />
      </div>
      <div>
        <label>Date d'embauche</label>
        <input type="date" name="hireDate" className="border p-2 rounded w-full" required />
      </div>
      <div className="col-span-2">
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded w-full">
          Ajouter le consultant
        </button>
      </div>
    </form>
  );
}
