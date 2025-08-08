"use client";

import { useSession, signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") return <p>Chargement...</p>;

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
