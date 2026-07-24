"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { GoalCard } from "./GoalCard";
import { GoalFormDialog } from "./GoalFormDialog";
import { ContributeDialog } from "./ContributeDialog";
import type { SavingsGoalItem } from "@/lib/types";

export function GoalsView({ goals }: { goals: SavingsGoalItem[] }) {
  const [createOpen, setCreateOpen] = useState(false);
  const [contributingGoal, setContributingGoal] =
    useState<SavingsGoalItem | null>(null);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Goals</h1>
        <Button onClick={() => setCreateOpen(true)}>New goal</Button>
      </div>

      {goals.length === 0 ? (
        <p className="rounded-md border border-dashed border-neutral-200 p-8 text-center text-sm text-neutral-400 dark:border-neutral-800">
          No savings goals yet. Create one to start tracking progress.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {goals.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              onContribute={setContributingGoal}
            />
          ))}
        </div>
      )}

      <GoalFormDialog open={createOpen} onOpenChange={setCreateOpen} />
      <ContributeDialog
        goal={contributingGoal}
        onOpenChange={(open) => {
          if (!open) setContributingGoal(null);
        }}
      />
    </div>
  );
}
