import { Layout } from "@/components/layout/Layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Users, DollarSign, Calendar, ArrowRight, Wallet, Briefcase } from "lucide-react";

import prisma  from "@/lib/prisma";
import FinanceCharts from "./finance/chart"; // On suppose que ce composant est aussi adaptable

// Pas de changement dans la structure de données
const quickActions = [
  { title: "Tableau de Bord RH", description: "Vue d'ensemble des ressources humaines", href: "/dashboard/rh", icon: Users, color: "bg-blue-500" },
  { title: "Tableau de Bord Finance", description: "Suivi financier en temps réel", href: "/dashboard/finance", icon: DollarSign, color: "bg-green-500" },
  { title: "Gestion des Employés", description: "Administrer l'équipe", href: "/rh/employes", icon: Users, color: "bg-purple-500" },
  { title: "Congés et Absences", description: "Valider les demandes", href: "/rh/conges", icon: Calendar, color: "bg-orange-500" },
];

export default async function HomePage() {
  // Pas de changement dans la logique de récupération des données
  const totalIncome = await prisma.financialOperation.aggregate({ _sum: { amount: true }, where: { type: "INCOME" } });
  const totalExpense = await prisma.financialOperation.aggregate({ _sum: { amount: true }, where: { type: "EXPENSE" } });
  const employeeCount = await prisma.consultant.count();
  const projectCount = await prisma.project.count();
  const recentOperations = await prisma.financialOperation.findMany({ orderBy: { date: "desc" }, take: 5 });
  const allOperationsForChart = await prisma.financialOperation.findMany({ orderBy: { date: "desc" }, take: 50 });

  const incomeAmount = totalIncome._sum.amount || 0;
  const expenseAmount = totalExpense._sum.amount || 0;
  const currentBalance = incomeAmount - expenseAmount;

  const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);

  return (
    <Layout title="Tableau de Bord Principal">
      <div className="space-y-8">
        {/* Bannière de bienvenue optimisée pour le mode sombre */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-800 dark:to-purple-800 text-white p-6 rounded-lg">
          <h1 className="text-2xl font-bold mb-2">Bienvenue dans GestionApp</h1>
          <p className="text-blue-100 dark:text-blue-200">
            Gérez efficacement vos ressources humaines et financières depuis cette interface centralisée.
          </p>
        </div>

        {/* REFACTORING : Cartes de statistiques utilisant le composant Card de shadcn */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="pt-6 flex items-center gap-4">
              <Wallet className="text-green-500 dark:text-green-400" size={32} />
              <div>
                <p className="text-sm text-muted-foreground">Revenus</p>
                <p className="text-xl font-bold text-foreground">{formatCurrency(incomeAmount)}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 flex items-center gap-4">
              <Wallet className="text-red-500 dark:text-red-400" size={32} />
              <div>
                <p className="text-sm text-muted-foreground">Dépenses</p>
                <p className="text-xl font-bold text-foreground">{formatCurrency(expenseAmount)}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 flex items-center gap-4">
              <Briefcase className="text-blue-500 dark:text-blue-400" size={32} />
              <div>
                <p className="text-sm text-muted-foreground">Projets</p>
                <p className="text-xl font-bold text-foreground">{projectCount}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 flex items-center gap-4">
              <Users className="text-purple-500 dark:text-purple-400" size={32} />
              <div>
                <p className="text-sm text-muted-foreground">Consultants</p>
                <p className="text-xl font-bold text-foreground">{employeeCount}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4 text-foreground">Accès Rapide</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action) => (
              <Link key={action.title} href={action.href} className="group">
                {/* Les cartes s'adaptent, le survol est géré via `hover:bg-accent` */}
                <Card className="h-full transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <CardContent className="pt-6">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-lg ${action.color}`}>
                        <action.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium">{action.title}</h3>
                        <p className="text-sm text-muted-foreground group-hover:text-accent-foreground/80">{action.description}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Les cartes `Card` de shadcn s'adaptent nativement au mode sombre */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Indicateurs Clés</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Nombre d'employés</span>
                <span className="font-bold text-foreground">{employeeCount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Demandes en attente</span>
                {/* Couleurs ajustées pour le mode sombre */}
                <span className="font-bold text-orange-600 dark:text-orange-400">7</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Solde actuel</span>
                <span className="font-bold text-green-600 dark:text-green-400">{formatCurrency(currentBalance)}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Activité Récente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentOperations.map((op) => (
                  <div key={op.id} className="flex items-start space-x-3">
                    <div className={`w-2 h-2 ${op.type === 'INCOME' ? 'bg-green-500' : 'bg-red-500'} rounded-full mt-2`}></div>
                    <div className="text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">{op.label || "Opération sans libellé"}</span>
                      {/* Couleurs ajustées pour le mode sombre */}
                      <span className={`ml-2 font-bold ${op.type === 'INCOME' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-500'}`}>
                        {op.type === 'INCOME' ? '+' : '-'} {formatCurrency(op.amount)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Aperçu Financier</CardTitle>
          </CardHeader>
          <CardContent>
            <FinanceCharts data={allOperationsForChart} />
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
