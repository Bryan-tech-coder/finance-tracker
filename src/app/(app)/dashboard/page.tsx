import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { SpendingByCategoryChart } from "@/components/dashboard/SpendingByCategoryChart";
import { IncomeVsExpenseChart } from "@/components/dashboard/IncomeVsExpenseChart";
import { CATEGORY_LABELS, type CategoryValue } from "@/lib/types";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session!.user.id;

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

  const [totalsByType, categoryTotals, recentTransactions] = await Promise.all([
    prisma.transaction.groupBy({
      by: ["type"],
      where: { userId },
      _sum: { amount: true },
    }),
    prisma.transaction.groupBy({
      by: ["category"],
      where: {
        userId,
        type: "EXPENSE",
        date: { gte: startOfMonth, lte: endOfMonth },
      },
      _sum: { amount: true },
    }),
    prisma.transaction.findMany({
      where: { userId, date: { gte: sixMonthsAgo } },
      select: { type: true, amount: true, date: true },
    }),
  ]);

  const totalIncome = Number(
    totalsByType.find((t) => t.type === "INCOME")?._sum.amount ?? 0
  );
  const totalExpenses = Number(
    totalsByType.find((t) => t.type === "EXPENSE")?._sum.amount ?? 0
  );

  const categoryData = categoryTotals
    .map((c) => ({
      category: c.category as CategoryValue,
      label: CATEGORY_LABELS[c.category as CategoryValue],
      amount: Number(c._sum.amount ?? 0),
    }))
    .sort((a, b) => b.amount - a.amount);

  const monthBuckets: { key: string; month: string; income: number; expense: number }[] =
    [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    monthBuckets.push({
      key: `${d.getFullYear()}-${d.getMonth()}`,
      month: d.toLocaleDateString("en-US", { month: "short" }),
      income: 0,
      expense: 0,
    });
  }
  for (const t of recentTransactions) {
    const key = `${t.date.getFullYear()}-${t.date.getMonth()}`;
    const bucket = monthBuckets.find((b) => b.key === key);
    if (!bucket) continue;
    if (t.type === "INCOME") bucket.income += Number(t.amount);
    else bucket.expense += Number(t.amount);
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold">Dashboard</h1>

      <SummaryCards totalIncome={totalIncome} totalExpenses={totalExpenses} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
          <h2 className="mb-2 text-sm font-medium text-neutral-500">
            Spending by category (this month)
          </h2>
          <SpendingByCategoryChart data={categoryData} />
        </div>
        <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
          <h2 className="mb-2 text-sm font-medium text-neutral-500">
            Income vs. expenses (last 6 months)
          </h2>
          <IncomeVsExpenseChart data={monthBuckets} />
        </div>
      </div>
    </div>
  );
}
