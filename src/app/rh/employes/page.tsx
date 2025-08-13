// app/rh/employes/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Layout } from "@/components/layout/Layout";
// ... autres imports de shadcn
import { Plus, Search, Loader2 } from "lucide-react";
import { useDebounce } from "use-debounce";

// 1. Importer la nouvelle fonction depuis le bon fichier d'actions.
import { createConsultant } from "../../consultants/actions";
import { Input } from "@/components/ui/input";
import { Dialog } from "@radix-ui/react-dialog";
import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

type Employe = {
  id: string;
  name: string;
  role: string;
  site: string | null;
  status: string;
  email: string;
  hireDate: string;
};

export default function EmployesPage() {
  const [employes, setEmployes] = useState<Employe[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [debouncedSearchTerm] = useDebounce(searchTerm, 300);

  const fetchEmployes = async (search: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/consultants${search ? `?search=${search}` : ""}`);
      const data = await res.json();
      console.log(data)
      setEmployes(data);
    } catch (error) {
      console.error("Failed to fetch employes:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployes(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const data = {
      nom: formData.get("nom") as string,
      email: formData.get("email") as string,
      role: formData.get("role") as string,
      site: formData.get("site") as string | null,
      dateEmbauche: new Date(formData.get("dateEmbauche") as string),
    };

    const result = await createConsultant(data);

    if (result && result.success) {
      setIsDialogOpen(false); // Ferme la modal
    } else if (result) {
      alert(result.message);
    }
  };

  const getBadgeVariant = (statut: string) => {
    switch (statut?.toLowerCase()) {
      case "actif": return "default";
      case "congé": return "outline";
      default: return "secondary";
    }
  };

  return (
    <Layout title="Gestion des Employés">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher par nom, rôle, email..."
              className="pl-10 w-80"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="mr-2 h-4 w-4" />Ajouter un employé</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-xl">
              <form onSubmit={handleFormSubmit}>
                <DialogHeader>
                  <DialogTitle>Nouvel Employé</DialogTitle>
                  <DialogDescription>Ajoutez un nouvel employé à votre équipe.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="nom" className="text-right">Nom</Label>
                    <Input id="nom" name="nom" className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="email" className="text-right">Email</Label>
                    <Input id="email" name="email" type="email" className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    {/* 5. CORRECTION : Mettre le nom en minuscule pour la cohérence ('role' et non 'Role') */}
                    <Label htmlFor="role" className="text-right">Rôle</Label>
                    <Input id="role" name="role" className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="dateEmbauche" className="text-right">Date d'embauche</Label>
                    <Input id="dateEmbauche" name="dateEmbauche" type="date" className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="site" className="text-right">Site</Label>
                    <Select name="site">
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Sélectionner un site" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Paris">Paris</SelectItem>
                        <SelectItem value="Lyon">Lyon</SelectItem>
                        <SelectItem value="Marseille">Marseille</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Ajouter l'employé</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Tableau des employés */}
        <Card>
          <CardHeader><CardTitle>Liste des Employés ({employes.length})</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nom</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Site</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Date d'embauche</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow><TableCell colSpan={5} className="text-center"><Loader2 className="mx-auto my-4 h-6 w-6 animate-spin" /></TableCell></TableRow>
                ) : employes.length > 0 ? (
                  employes.map((employe) => (
                    <TableRow key={employe.id}>
                      <TableCell className="font-medium">
                        <Link href={`/rh/employes/${employe.id}`} className="hover:underline">{employe.name}</Link>
                      </TableCell>
                      <TableCell>{employe.role}</TableCell>
                      <TableCell>{employe.site || "N/A"}</TableCell>
                      <TableCell><Badge variant={getBadgeVariant(employe.status)}>{employe.status || "Inconnu"}</Badge></TableCell>
                      <TableCell>{new Date(employe.hireDate).toLocaleDateString("fr-FR")}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow><TableCell colSpan={5} className="text-center">Aucun employé trouvé.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}