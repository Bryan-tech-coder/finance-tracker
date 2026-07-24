"use client";

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { CATEGORY_COLORS } from "@/lib/chartColors";
import type { CategoryValue } from "@/lib/types";

type Slice = { category: CategoryValue; label: string; amount: number };

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function SpendingByCategoryChart({ data }: { data: Slice[] }) {
  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-neutral-400">
        No expenses recorded this month.
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={data}
          dataKey="amount"
          nameKey="label"
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={2}
          label={({ name, percent }) =>
            `${name} ${Math.round((percent ?? 0) * 100)}%`
          }
          labelLine={false}
          isAnimationActive={false}
        >
          {data.map((slice) => (
            <Cell
              key={slice.category}
              fill={CATEGORY_COLORS[slice.category]}
              stroke="var(--background, #fcfcfb)"
              strokeWidth={2}
            />
          ))}
        </Pie>
        <Tooltip formatter={(value) => formatCurrency(Number(value))} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
