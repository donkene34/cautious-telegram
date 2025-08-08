"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { LogIn } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false, // on gère la redirection manuellement
    });

    if (!res?.error) {
      router.push("/dashboard");
    } else {
      alert("Email ou mot de passe incorrect");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded shadow w-80 space-y-4"
      >
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <LogIn /> Connexion
        </h1>
        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Mot de passe"
          className="w-full border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Se connecter
        </button>
      </form>
      <p className="text-sm text-center">
            Pas encore de compte ?{" "}
            <a href="/register" className="text-blue-600 hover:underline">
                S'inscrire
            </a>
        </p>

    </div>
  );
}
