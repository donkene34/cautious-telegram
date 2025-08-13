"use client";

import { useSession, signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

function LoadingSpinner() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="h-16 w-16 animate-spin rounded-full border-4 border-t-4 border-gray-200 border-t-blue-600"></div>
    </div>
  );
}

export default function DashboardPage() {
  const { data: session, status } = useSession({
    required: true,
  });
  const router = useRouter();

  if (status === "loading") {
    return <LoadingSpinner />;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">
        Bienvenue {session?.user?.name || "Utilisateur"} 👋
      </h1>
      <p className="mt-2 text-gray-600">Vous êtes connecté en tant que {session?.user?.email}</p>

      <button
        onClick={() => signOut({ callbackUrl: "/login" })}
        className="mt-6 flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded"
      >
        <LogOut /> Se déconnecter
      </button>
    </div>
  );
}
