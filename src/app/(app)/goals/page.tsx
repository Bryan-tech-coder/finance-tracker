import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { GoalsView } from "@/components/goals/GoalsView";
import type { SavingsGoalItem } from "@/lib/types";

export default async function GoalsPage() {
  const session = await auth();
  const userId = session!.user.id;

  const goals = await prisma.savingsGoal.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  const items: SavingsGoalItem[] = goals.map((g) => ({
    id: g.id,
    name: g.name,
    targetAmount: Number(g.targetAmount),
    currentAmount: Number(g.currentAmount),
    targetDate: g.targetDate ? g.targetDate.toISOString() : null,
  }));

  return <GoalsView goals={items} />;
}
