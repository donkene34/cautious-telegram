"use server";

import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { revalidatePath } from "next/cache";

const financeSchema = z.object({
  type: z.enum(["INCOME", "EXPENSE"]),
  amount: z.coerce.number().positive(),
  category: z.string().min(1),
  account: z.string().min(1),
  date: z.string().min(1),
  note: z.string().optional(),
});

export async function createOperation(formData: FormData) {
  const parsed = financeSchema.parse({
    type: formData.get("type"),
    amount: formData.get("amount"),
    category: formData.get("category"),
    account: formData.get("account"),
    date: formData.get("date"),
    note: formData.get("note"),
  });

  await prisma.financialOperation.create({
    data: {
      type: parsed.type,
      amount: parsed.amount,
      category: parsed.category,
      account: parsed.account,
      date: new Date(parsed.date),
      note: parsed.note,
    },
  });

  revalidatePath("/finance");
}

export async function deleteOperation(id: string) {
  await prisma.financialOperation.delete({ where: { id } });
  revalidatePath("/finance");
}
