"use client";

import Link from "next/link";
import { BarChart3, Users, Briefcase, Wallet } from "lucide-react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Dashboard", icon: BarChart3 },
  { href: "/finance", label: "Finances", icon: Wallet },
  { href: "/projects", label: "Projets", icon: Briefcase },
  { href: "/consultants", label: "Consultants", icon: Users }
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white shadow-lg flex flex-col">
      <div className="p-4 text-xl font-bold border-b">ManageOptimum</div>
      <nav className="flex-1 p-4 space-y-2">
        {navLinks.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center gap-3 p-2 rounded hover:bg-gray-100 ${
              pathname === href ? "bg-gray-200 font-semibold" : ""
            }`}
          >
            <Icon size={20} />
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
