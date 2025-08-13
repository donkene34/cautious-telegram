"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

interface EmployeFormData {
  nom: string;
  email: string;
  role: string;
  site: string | null;
  dateEmbauche: Date;
}

export async function createConsultant(data: EmployeFormData) {
  try {
    await prisma.consultant.create({
      data: {
        name: data.nom,
        email: data.email,
        role: data.role,
        hireDate: data.dateEmbauche,
      },
    });

    revalidatePath("/rh/employes");

    return { success: true, message: "Employé ajouté avec succès !" };

  } catch (error) {
    console.error("Erreur lors de la création de l'employé:", error);
    return { success: false, message: "Une erreur est survenue sur le serveur." };
  }
}