"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import type { TaskStatus, Priority } from "@prisma/client";

export async function createTask(formData: FormData) {
  const title = formData.get("title") as string;
  const status = formData.get("status") as TaskStatus;
  const priority = formData.get("priority") as Priority;
  const deadline = formData.get("deadline") as string;
  const projectId = formData.get("projectId") as string;

  if (!title || !projectId) return;

  const consultantId = formData.get("consultantId") as string;
  await prisma.task.create({
    data: {
      title,
      status,
      priority,
      deadline: new Date(deadline),
      projectId,
      consultantId: consultantId || null
    }
  });


  revalidatePath(`/projects/${projectId}`);
}

export async function deleteTask(id: string, projectId: string) {
  await prisma.task.delete({ where: { id } });
  revalidatePath(`/projects/${projectId}`);
}
