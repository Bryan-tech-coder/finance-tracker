"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { deleteGoal } from "@/lib/actions/goals";
import type { SavingsGoalItem } from "@/lib/types";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function GoalCard({
  goal,
  onContribute,
}: {
  goal: SavingsGoalItem;
  onContribute: (goal: SavingsGoalItem) => void;
}) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const progress = Math.min(
    100,
    Math.round((goal.currentAmount / goal.targetAmount) * 100)
  );
  const isComplete = goal.currentAmount >= goal.targetAmount;

  async function handleDelete() {
    if (!confirm(`Delete goal "${goal.name}"?`)) return;
    setIsDeleting(true);
    await deleteGoal(goal.id);
    setIsDeleting(false);
    router.refresh();
  }

  return (
    <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-medium">{goal.name}</p>
          {goal.targetDate && (
            <p className="text-xs text-neutral-500">
              Target: {new Date(goal.targetDate).toLocaleDateString("en-US")}
            </p>
          )}
        </div>
        {isComplete && (
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400">
            Complete
          </span>
        )}
      </div>

      <div className="mt-4">
        <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between text-sm">
          <span className="text-neutral-500">
            {formatCurrency(goal.currentAmount)} of{" "}
            {formatCurrency(goal.targetAmount)}
          </span>
          <span className="font-medium">{progress}%</span>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <Button size="sm" onClick={() => onContribute(goal)}>
          Add funds
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={handleDelete}
          disabled={isDeleting}
        >
          Delete
        </Button>
      </div>
    </div>
  );
}
