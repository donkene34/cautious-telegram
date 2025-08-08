"use client";

import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

export default function Header() {
  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Tableau de bord</h1>
      <button
        onClick={() => signOut()}
        className="flex items-center gap-2 text-red-500 hover:text-red-700"
      >
        <LogOut size={18} /> Déconnexion
      </button>
    </header>
  );
}
