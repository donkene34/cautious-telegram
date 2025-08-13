"use client";

import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// --- 1. MODIFICATION DES IMPORTS ---
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Plus, Minus, Search, TrendingUp, TrendingDown, Loader2 } from "lucide-react";
import { useDebounce } from "use-debounce";

// Importer l'action serveur
import { createFinancialOperation } from "./actions";

// Définir les types pour plus de clarté
type Operation = {
  id: string;
  date: string;
  label: string;
  category: string;
  amount: number;
  type: "INCOME" | "EXPENSE";
};

const categories = ["Ventes", "Services", "Personnel", "Charges", "Investissements", "Autres"];

export default function HistoriqueFinancePage() {
  // États pour les données et le chargement
  const [operations, setOperations] = useState<Operation[]>([]);
  const [totalIncome, setTotalIncome] = useState<number>(0);
  const [totalExpense, setTotalExpense] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);

  // États pour les filtres et les formulaires
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  // --- 2. CHANGEMENT DU NOM DE L'ÉTAT POUR PLUS DE CLARTÉ ---
  const [isDialogOpen, setIsDialogOpen] = useState<{ type: 'INCOME' | 'EXPENSE' | null, open: boolean }>({ type: null, open: false });

  const [debouncedSearchTerm] = useDebounce(searchTerm, 300);

  // Fonction pour charger les données depuis l'API
  const fetchOperations = async (search: string, category: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/finance/operations?search=${search}&category=${category}`);
       if (!res.ok) {
        throw new Error(`API call failed with status: ${res.status}`);
      }
      const data = await res.json();
      setOperations(data.operations || []);
      setTotalIncome(data.totalIncome || 0);
      setTotalExpense(data.totalExpense || 0);

    } catch (error) {
      console.error("Failed to fetch financial data:", error);
      setTotalIncome(0);
      setTotalExpense(0);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOperations(debouncedSearchTerm, selectedCategory);
  }, [debouncedSearchTerm, selectedCategory]);

  // Fonction pour gérer la soumission des formulaires
  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const type = isDialogOpen.type;

    if (!type) return;

    const data = {
      date: new Date(formData.get("date") as string),
      label: formData.get("label") as string,
      amount: parseFloat(formData.get("amount") as string),
      category: formData.get("category") as string,
      type: type,
    };

    const result = await createFinancialOperation(data);
    if (result.success) {
      setIsDialogOpen({ type: null, open: false });
    } else {
      alert(result.message);
    }
  };

  const formatCurrency = (amount: number) => {
    if (typeof amount !== 'number' || isNaN(amount)) {
      return "€0,00";
    }
    return `€${amount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}`;
  };

  return (
    <Layout title="Historique des Flux Financiers">
      <div className="space-y-6">
        {/* Cartes de résumé (inchangées) */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600 dark:text-green-400">Total Entrées</p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">{formatCurrency(totalIncome)}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-600 dark:text-red-500">Total Sorties</p>
                  <p className="text-2xl font-bold text-red-600 dark:text-red-500">{formatCurrency(totalExpense)}</p>
                </div>
                <TrendingDown className="h-8 w-8 text-red-600 dark:text-red-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Solde Net</p>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{formatCurrency(totalIncome - totalExpense)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filtres et actions */}
        <Card>
          <CardHeader><CardTitle>Filtres et Actions</CardTitle></CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4 items-end">
              <div className="flex-1 min-w-[250px]">
                <Label htmlFor="search" className="mb-2">Rechercher</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="search" placeholder="Rechercher par libellé..." className="pl-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                </div>
              </div>
              <div className="min-w-48">
                <Label htmlFor="category" className="mb-2">Catégorie</Label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger><SelectValue placeholder="Toutes les catégories" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes les catégories</SelectItem>
                    {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              {/* --- 3. MODIFICATION DES BOUTONS --- */}
              <div className="flex gap-2">
                <Button className="bg-green-600 hover:bg-green-700 dark:text-white" onClick={() => setIsDialogOpen({ type: 'INCOME', open: true })}>
                  <Plus className="mr-2 h-4 w-4" /> Nouvelle Entrée
                </Button>
                <Button variant="destructive" onClick={() => setIsDialogOpen({ type: 'EXPENSE', open: true })}>
                  <Minus className="mr-2 h-4 w-4" /> Nouvelle Sortie
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tableau des flux (inchangé) */}
        <Card>
          <CardHeader><CardTitle>Historique des Flux ({operations.length} transactions)</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Libellé</TableHead>
                  <TableHead>Catégorie</TableHead>
                  <TableHead className="text-right">Montant</TableHead>
                  <TableHead>Type</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow><TableCell colSpan={5} className="text-center"><Loader2 className="mx-auto my-4 h-6 w-6 animate-spin" /></TableCell></TableRow>
                ) : operations.length > 0 ? (
                  operations.map((op) => (
                    <TableRow key={op.id}>
                      <TableCell>{new Date(op.date).toLocaleDateString('fr-FR')}</TableCell>
                      <TableCell className="font-medium">{op.label}</TableCell>
                      <TableCell><Badge variant="outline">{op.category}</Badge></TableCell>
                      <TableCell className={`text-right font-medium ${op.type === 'INCOME' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-500'}`}>
                        {op.type === 'INCOME' ? '+' : '-'} {formatCurrency(op.amount)}
                      </TableCell>
                      <TableCell>
                        <Badge variant={op.type === "INCOME" ? "default" : "destructive"}>
                          {op.type === "INCOME" ? "Entrée" : "Sortie"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow><TableCell colSpan={5} className="text-center">Aucune transaction trouvée.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* --- 4. MODIFICATION DE LA STRUCTURE : DIALOG REMPLACE SHEET --- */}
        <Dialog open={isDialogOpen.open} onOpenChange={(open) => setIsDialogOpen({ type: isDialogOpen.type, open })}>
          <DialogContent className="sm:max-w-md">
            <form onSubmit={handleFormSubmit}>
              <DialogHeader>
                <DialogTitle className={isDialogOpen.type === 'INCOME' ? 'text-green-600' : 'text-red-600'}>
                  {isDialogOpen.type === 'INCOME' ? 'Nouvelle Entrée' : 'Nouvelle Sortie'}
                </DialogTitle>
                <DialogDescription>
                  {isDialogOpen.type === 'INCOME' ? 'Ajoutez une nouvelle entrée d\'argent.' : 'Enregistrez une nouvelle sortie d\'argent.'}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="date" className="text-right">Date</Label>
                  <Input id="date" name="date" type="date" className="col-span-3" defaultValue={new Date().toISOString().split('T')[0]} required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="label" className="text-right">Libellé</Label>
                  <Input id="label" name="label" className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="amount" className="text-right">Montant</Label>
                  <Input id="amount" name="amount" type="number" step="0.01" className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="category" className="text-right">Catégorie</Label>
                  <Select name="category" required>
                    <SelectTrigger className="col-span-3"><SelectValue placeholder="Sélectionner une catégorie" /></SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className={isDialogOpen.type === 'INCOME' ? 'bg-green-600 hover:bg-green-700' : ''} variant={isDialogOpen.type === 'EXPENSE' ? 'destructive' : 'default'}>
                  Ajouter l'opération
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}