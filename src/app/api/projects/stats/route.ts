import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { Task, Project } from "@prisma/client";

export async function GET() {
  const projects: (Project & { tasks: Task[] })[] = await prisma.project.findMany({
    include: { tasks: true }
  });

  const projectProgress = projects.map((p: Project & { tasks: Task[] }) => {
    const total = p.tasks.length;
    const done = p.tasks.filter((t: Task) => t.status === "DONE").length;
    return {
      title: p.title,
      progress: total > 0 ? Math.round((done / total) * 100) : 0
    };
  });

  return NextResponse.json({
    progress: projectProgress
  });
}
