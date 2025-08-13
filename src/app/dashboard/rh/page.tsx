import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Users, TrendingUp, Calendar, AlertTriangle } from "lucide-react"
import { Layout } from "@/components/layout/Layout"

const stats = [
  {
    title: "Effectifs Total",
    value: "248",
    change: "+5%",
    changeType: "positive",
    icon: Users,
  },
  {
    title: "Taux de Turnover",
    value: "12.3%",
    change: "-2.1%",
    changeType: "positive",
    icon: TrendingUp,
  },
  {
    title: "Absences du Mois",
    value: "18",
    change: "+3",
    changeType: "negative",
    icon: Calendar,
  },
  {
    title: "Congés en Attente",
    value: "7",
    change: "2 urgents",
    changeType: "warning",
    icon: AlertTriangle,
  },
]

export default function DashboardRH() {
  return (
    <Layout title="Tableau de Bord RH">
      <div className="space-y-8">
        {/* Indicateurs Clés */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className={`text-xs ${
                    stat.changeType === 'positive' ? 'text-green-600' :
                    stat.changeType === 'negative' ? 'text-red-600' :
                    'text-orange-600'
                  }`}>
                    {stat.change}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Graphiques - Placeholders */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Évolution des Effectifs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 flex items-center justify-center bg-gray-50 rounded-md">
                <p className="text-muted-foreground">Graphique à intégrer</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Répartition par Département</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 flex items-center justify-center bg-gray-50 rounded-md">
                <p className="text-muted-foreground">Graphique à intégrer</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  )
}

