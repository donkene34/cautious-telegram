import { Layout } from "@/components/layout/Layout"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { DollarSign, TrendingUp, TrendingDown, AlertCircle } from "lucide-react"

export default function DashboardFinance() {
  return (
    <Layout title="Tableau de Bord Finance">
      <div className="space-y-8">
        {/* Solde Principal */}
        <Card className="border-l-4 border-l-green-500">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Solde en Temps Réel
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">€ 2,847,520.45</div>
            <p className="text-sm text-muted-foreground mt-1">
              Dernière mise à jour: il y a 2 minutes
            </p>
          </CardContent>
        </Card>

        {/* Indicateurs Financiers */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Entrées du Mois</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">€ 485,230</div>
              <p className="text-xs text-green-600">+8.2% vs mois dernier</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sorties du Mois</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">€ 342,180</div>
              <p className="text-xs text-red-600">+5.1% vs mois dernier</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Solde Net</CardTitle>
              <DollarSign className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">€ 143,050</div>
              <p className="text-xs text-blue-600">Bénéfice mensuel</p>
            </CardContent>
          </Card>
        </div>

        {/* Graphiques et Alertes */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Évolution Entrées/Sorties</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 flex items-center justify-center bg-gray-50 rounded-md">
                <p className="text-muted-foreground">Graphique linéaire à intégrer</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-orange-500" />
                Alertes Financières
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-l-4 border-l-orange-500 pl-4">
                  <p className="font-medium">Facture en retard</p>
                  <p className="text-sm text-muted-foreground">Fournisseur ABC - €5,240</p>
                </div>
                <div className="border-l-4 border-l-red-500 pl-4">
                  <p className="font-medium">Seuil critique</p>
                  <p className="text-sm text-muted-foreground">Compte courant sous 50k€</p>
                </div>
                <div className="border-l-4 border-l-blue-500 pl-4">
                  <p className="font-medium">Paiement programmé</p>
                  <p className="text-sm text-muted-foreground">Salaires - €124,500 demain</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  )
}