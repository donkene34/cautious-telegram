"use server";

import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { revalidatePath } from "next/cache";

const projectSchema = z.object({
  title: z.string().min(1),
  client: z.string().min(1),
  description: z.string().optional(),
  budget: z.coerce.number().positive(),
  startDate: z.string(),
  endDate: z.string(),
  status: z.enum(["PLANNED", "ACTIVE", "COMPLETED"]),
});

export async function createProject(formData: FormData) {
  const parsed = projectSchema.parse({
    title: formData.get("title"),
    client: formData.get("client"),
    description: formData.get("description"),
    budget: formData.get("budget"),
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate"),
    status: formData.get("status"),
  });

  await prisma.project.create({
    data: {
      title: parsed.title,
      client: parsed.client,
      description: parsed.description,
      budget: parsed.budget,
      startDate: new Date(parsed.startDate),
      endDate: new Date(parsed.endDate),
      status: parsed.status,
    },
  });

  revalidatePath("/projects");
}
export async function deleteProject(id: string) {
  await prisma.project.delete({ where: { id } });
  revalidatePath("/projects");
}
