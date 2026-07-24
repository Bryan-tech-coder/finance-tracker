"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { contributionSchema, goalSchema } from "@/lib/schemas";

async function requireUserId() {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }
  return session.user.id;
}

export type GoalFormState = { error?: string } | undefined;

export async function createGoal(formData: FormData): Promise<GoalFormState> {
  const userId = await requireUserId();

  const parsed = goalSchema.safeParse({
    name: formData.get("name"),
    targetAmount: formData.get("targetAmount"),
    targetDate: formData.get("targetDate"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { name, targetAmount, targetDate } = parsed.data;

  await prisma.savingsGoal.create({
    data: {
      userId,
      name,
      targetAmount,
      targetDate: targetDate ? new Date(targetDate) : null,
    },
  });

  revalidatePath("/goals");
}

export async function deleteGoal(id: string): Promise<void> {
  const userId = await requireUserId();

  await prisma.savingsGoal.deleteMany({ where: { id, userId } });

  revalidatePath("/goals");
}

export async function contributeToGoal(
  id: string,
  formData: FormData
): Promise<GoalFormState> {
  const userId = await requireUserId();

  const goal = await prisma.savingsGoal.findFirst({ where: { id, userId } });
  if (!goal) {
    return { error: "Goal not found" };
  }

  const parsed = contributionSchema.safeParse({
    amount: formData.get("amount"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  await prisma.savingsGoal.update({
    where: { id },
    data: {
      currentAmount: {
        increment: parsed.data.amount,
      },
    },
  });

  revalidatePath("/goals");
}
