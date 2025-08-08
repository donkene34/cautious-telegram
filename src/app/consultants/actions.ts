"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createConsultant(formData: FormData) {
  const consultant = await prisma.consultant.create({
    data: {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      role: formData.get("role") as string,
      hireDate: new Date(formData.get("hireDate") as string)
    }
  });

  const skills = (formData.get("skills") as string)
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);

  for (const skill of skills) {
    await prisma.skill.create({
      data: {
        name: skill,
        consultantId: consultant.id
      }
    });
  }

  revalidatePath("/consultants");
}
