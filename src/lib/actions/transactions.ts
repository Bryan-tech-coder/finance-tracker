"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { transactionSchema } from "@/lib/schemas";
import type { TransactionItem } from "@/lib/types";
import type { Category, TransactionType } from "@/generated/prisma/client";

type ImportRow = Pick<
  TransactionItem,
  "type" | "category" | "amount" | "description" | "date"
>;

async function requireUserId() {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }
  return session.user.id;
}

export type TransactionFormState = { error?: string } | undefined;

export async function createTransaction(
  formData: FormData
): Promise<TransactionFormState> {
  const userId = await requireUserId();

  const parsed = transactionSchema.safeParse({
    type: formData.get("type"),
    category: formData.get("category"),
    amount: Number(formData.get("amount")),
    description: formData.get("description"),
    date: formData.get("date"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { type, category, amount, description, date } = parsed.data;

  await prisma.transaction.create({
    data: {
      userId,
      type: type as TransactionType,
      category: category as Category,
      amount,
      description,
      date: new Date(date),
    },
  });

  revalidatePath("/transactions");
  revalidatePath("/dashboard");
}

export async function updateTransaction(
  id: string,
  formData: FormData
): Promise<TransactionFormState> {
  const userId = await requireUserId();

  const existing = await prisma.transaction.findFirst({
    where: { id, userId },
  });
  if (!existing) {
    return { error: "Transaction not found" };
  }

  const parsed = transactionSchema.safeParse({
    type: formData.get("type"),
    category: formData.get("category"),
    amount: Number(formData.get("amount")),
    description: formData.get("description"),
    date: formData.get("date"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { type, category, amount, description, date } = parsed.data;

  await prisma.transaction.update({
    where: { id },
    data: {
      type: type as TransactionType,
      category: category as Category,
      amount,
      description,
      date: new Date(date),
    },
  });

  revalidatePath("/transactions");
  revalidatePath("/dashboard");
}

export async function deleteTransaction(id: string): Promise<void> {
  const userId = await requireUserId();

  await prisma.transaction.deleteMany({ where: { id, userId } });

  revalidatePath("/transactions");
  revalidatePath("/dashboard");
}

export async function importTransactions(
  rows: ImportRow[]
): Promise<{ imported: number; error?: string }> {
  const userId = await requireUserId();

  if (rows.length === 0) {
    return { imported: 0 };
  }
  if (rows.length > 1000) {
    return { imported: 0, error: "CSV has too many rows (max 1000)" };
  }

  const data: {
    userId: string;
    type: TransactionType;
    category: Category;
    amount: number;
    description: string;
    date: Date;
  }[] = [];

  for (const row of rows) {
    const parsed = transactionSchema.safeParse({
      type: row.type,
      category: row.category,
      amount: row.amount,
      description: row.description,
      date: row.date,
    });
    if (!parsed.success) {
      return { imported: 0, error: parsed.error.issues[0].message };
    }
    data.push({
      userId,
      type: parsed.data.type as TransactionType,
      category: parsed.data.category as Category,
      amount: parsed.data.amount,
      description: parsed.data.description,
      date: new Date(parsed.data.date),
    });
  }

  const result = await prisma.transaction.createMany({ data });

  revalidatePath("/transactions");
  revalidatePath("/dashboard");

  return { imported: result.count };
}
