"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// Le type pour nos opérations financières dans le modèle Prisma
enum OperationType {
  INCOME = "INCOME",
  EXPENSE = "EXPENSE",
}

// L'interface pour les données du formulaire, pour la sécurité de type
interface OperationFormData {
  date: Date;
  label: string;
  amount: number;
  category: string;
  type: OperationType;
}

export async function createFinancialOperation(data: OperationFormData) {
  try {
    // Valider que le montant est positif
    if (data.amount <= 0) {
      return { success: false, message: "Le montant doit être supérieur à zéro." };
    }

    await prisma.financialOperation.create({
      data: {
        date: data.date,
        label: data.label,
        amount: data.amount,
        category: data.category,
        type: data.type,
      },
    });

    // Invalider le cache pour que la page affiche la nouvelle opération
    revalidatePath("/finance/historique");
    return { success: true, message: "Opération enregistrée avec succès." };

  } catch (error) {
    console.error("Erreur lors de la création de l'opération financière:", error);
    return { success: false, message: "Une erreur est survenue sur le serveur." };
  }
}