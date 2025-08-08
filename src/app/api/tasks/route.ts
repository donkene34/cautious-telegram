import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import type { Task } from "@prisma/client";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const projectId = searchParams.get("projectId");

  if (!projectId) {
    return NextResponse.json({ error: "Project ID manquant" }, { status: 400 });
  }

  const tasks: Task[] = await prisma.task.findMany({
    where: { projectId },
    orderBy: { deadline: "asc" }
  });

  return NextResponse.json(tasks);
}
