// src/components/ThemeToggleButton.tsx
"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggleButton() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Assure que le composant est bien monté côté client avant d'afficher l'UI
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Pour éviter le décalage d'UI lors du rendu serveur/client
    return <div className="fixed bottom-5 right-5 h-10 w-10 rounded-full bg-gray-200 animate-pulse"></div>;
  }

  return (
    <Button
      variant="secondary"
      size="icon"
      className="fixed bottom-5 right-5 z-50 h-10 w-10 rounded-full shadow-lg"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
      <span className="sr-only">Changer de thème</span>
    </Button>
  );
}