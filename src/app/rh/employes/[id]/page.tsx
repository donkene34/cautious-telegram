import { Layout } from "@/components/layout/Layout"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  FileText,
  Edit
} from "lucide-react"

// Données d'exemple basées sur l'ID
const getEmployeData = (id: string) => ({
  id: parseInt(id),
  nom: "Marie Dupont",
  poste: "Développeuse Senior",
  site: "Paris",
  statut: "Actif",
  email: "marie.dupont@company.com",
  telephone: "+33 1 23 45 67 89",
  adresse: "123 Rue de la République, 75001 Paris",
  dateEmbauche: "2021-03-15",
  salaire: "€65,000",
  typeContrat: "CDI",
  manager: "Jean Dubois",
})

export default function EmployeDetailPage({ params }: { params: { id: string } }) {
  const employe = getEmployeData(params.id)

  return (
    <Layout title={`Fiche de ${employe.nom}`}>
      <div className="space-y-6">
        {/* En-tête de profil */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src="/placeholder-avatar.jpg" alt={employe.nom} />
                  <AvatarFallback className="text-lg">MD</AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-2xl font-bold">{employe.nom}</h2>
                  <p className="text-muted-foreground">{employe.poste}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant={employe.statut === "Actif" ? "default" : "secondary"}>
                      {employe.statut}
                    </Badge>
                    <Badge variant="outline">{employe.site}</Badge>
                  </div>
                </div>
              </div>
              <Button>
                <Edit className="mr-2 h-4 w-4" />
                Modifier
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Onglets de détails */}
        <Tabs defaultValue="informations" className="space-y-4">
          <TabsList>
            <TabsTrigger value="informations">Informations personnelles</TabsTrigger>
            <TabsTrigger value="contrat">Contrat</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="historique">Historique</TabsTrigger>
          </TabsList>

          <TabsContent value="informations">
            <Card>
              <CardHeader>
                <CardTitle>Informations Personnelles</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Email</p>
                      <p className="text-sm text-muted-foreground">{employe.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Téléphone</p>
                      <p className="text-sm text-muted-foreground">{employe.telephone}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Adresse</p>
                      <p className="text-sm text-muted-foreground">{employe.adresse}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Date d'embauche</p>
                      <p className="text-sm text-muted-foreground">{employe.dateEmbauche}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contrat">
            <Card>
              <CardHeader>
                <CardTitle>Informations Contractuelles</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm font-medium">Type de contrat</p>
                    <p className="text-sm text-muted-foreground">{employe.typeContrat}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Salaire annuel</p>
                    <p className="text-sm text-muted-foreground">{employe.salaire}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Manager direct</p>
                    <p className="text-sm text-muted-foreground">{employe.manager}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Site de travail</p>
                    <p className="text-sm text-muted-foreground">{employe.site}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents">
            <Card>
              <CardHeader>
                <CardTitle>Documents</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Contrat de travail</p>
                        <p className="text-xs text-muted-foreground">Uploadé le 15/03/2021</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Télécharger</Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">CV</p>
                        <p className="text-xs text-muted-foreground">Uploadé le 10/03/2021</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Télécharger</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="historique">
            <Card>
              <CardHeader>
                <CardTitle>Historique</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-l-2 border-blue-500 pl-4">
                    <p className="text-sm font-medium">Promotion</p>
                    <p className="text-xs text-muted-foreground">15/01/2024 - Promue Développeuse Senior</p>
                  </div>
                  <div className="border-l-2 border-green-500 pl-4">
                    <p className="text-sm font-medium">Augmentation</p>
                    <p className="text-xs text-muted-foreground">01/07/2023 - Augmentation de 8%</p>
                  </div>
                  <div className="border-l-2 border-gray-500 pl-4">
                    <p className="text-sm font-medium">Embauche</p>
                    <p className="text-xs text-muted-foreground">15/03/2021 - Début en tant que Développeuse</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  )
}