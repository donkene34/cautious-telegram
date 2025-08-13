"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const imageUrl = "/high-angle-geometrical-figures-with-copy-space.jpg";

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null); 
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false, // On gère la redirection manuellement
    });

    if (result?.error) {
      setError("Email ou mot de passe invalide. Veuillez réessayer.");
    } else if (result?.ok) {
      console.log('ok')
      router.push("/");
    }
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="border w-full border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-gray-800 h-full flex  overflow-hidden">
        <div className="relative hidden w-1/2 items-center justify-center bg-blue-600 lg:flex" style={{
        // Les doubles accolades sont normales : la première pour le JSX, la seconde pour l'objet de style.
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}>
           <div className="z-10 text-center text-white">
                <h1 className="text-4xl font-bold">Cautious Telegram</h1>
                <p className="mt-2">Votre solution RH et Finance tout-en-un.</p>
           </div>
        </div>

        <div className="w-full lg:w-1/2 max-w-md mx-auto flex flex-col justify-center">
          <h2 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            Connexion
          </h2>
          <p className="mb-8 text-gray-600 dark:text-gray-400">
            Connectez-vous à votre compte pour continuer
          </p>

          <form onSubmit={handleLogin}>
            {error && (
              <div className="mb-4 rounded bg-red-100 p-3 text-center text-red-700">
                {error}
              </div>
            )}
            
            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                Email
              </label>
              <input
                type="email"
                placeholder="exemple@domaine.com"
                className="w-full rounded-md border border-gray-300 bg-gray-50 p-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-6">
              <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
                Mot de passe
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full rounded-md border border-gray-300 bg-gray-50 p-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full rounded-md bg-blue-600 px-5 py-3 text-center text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 cursor-pointer"
            >
              Se connecter
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
