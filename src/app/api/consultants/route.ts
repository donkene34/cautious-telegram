import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search");

  const consultants = await prisma.consultant.findMany({
    where: search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" } },
            { role: { contains: search, mode: "insensitive" } },
            { skills: { some: { name: { contains: search, mode: "insensitive" } } } }
          ]
        }
      : {},
    include: { tasks: true, skills: true }
  });

  return NextResponse.json(consultants);
}
