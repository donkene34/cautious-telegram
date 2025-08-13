import  prisma  from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search");
  try {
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
  } catch (error) {
    console.error("Erreur API /api/consultant:", error);
    return new NextResponse(
      JSON.stringify({ error: "Impossible de récupérer les employés." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
