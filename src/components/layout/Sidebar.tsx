"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  DollarSign, 
  History,
  Building2
} from "lucide-react"
import { Separator } from "@/components/ui/separator"

const navigation = [
  {
    name: "Tableaux de Bord",
    items: [
      { name: "RH", href: "/dashboard/rh", icon: LayoutDashboard },
      { name: "Finance", href: "/dashboard/finance", icon: DollarSign },
    ],
  },
  {
    name: "Ressources Humaines",
    items: [
      { name: "Employés", href: "/rh/employes", icon: Users },
      { name: "Congés & Absences", href: "/rh/conges", icon: Calendar },
    ],
  },
  {
    name: "Finance",
    items: [
      { name: "Historique des Flux", href: "/finance/historique", icon: History },
    ],
  },
]

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()

  return (
    <div className={cn("pb-12 w-64 h-full bg-background border-r px-4 dark:bg-gray-900", className)} style={{ height:'100vh'}}>
      <div className="space-y-4 py-4">
        <div className="px-6 py-2">
          <div className="flex items-center gap-2">
            <Building2 className="h-8 w-8 text-primary" />
            {/* Le texte du titre hérite de la couleur par défaut (`text-foreground`) qui change avec le thème */}
            <h2 className="text-lg font-semibold">GestionApp</h2>
          </div>
        </div>

        {navigation.map((section) => (
          <div key={section.name} className="px-3">
            {/* `text-muted-foreground` est une couleur sémantique de shadcn.
                Elle est conçue pour s'éclaircir automatiquement en mode sombre. Aucune modification n'est requise. */}
            <h3 className="mb-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {section.name}
            </h3>
            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      // `hover:bg-accent` et `hover:text-accent-foreground` sont des classes de shadcn.
                      // Elles changent automatiquement de couleur en mode sombre.
                      "flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                      // La couleur du lien actif et inactif change aussi automatiquement.
                      pathname === item.href
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    <Icon className="mr-3 h-4 w-4" />
                    {item.name}
                  </Link>
                )
              })}
            </div>
            {/* Le séparateur de shadcn s'adapte aussi automatiquement au thème. */}
            <Separator className="mt-4" />
          </div>
        ))}
      </div>
    </div>
  )
}