function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function SummaryCards({
  totalIncome,
  totalExpenses,
}: {
  totalIncome: number;
  totalExpenses: number;
}) {
  const net = totalIncome - totalExpenses;
  const savingsRate =
    totalIncome === 0 ? 0 : Math.round((net / totalIncome) * 100);

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        <p className="text-xs text-neutral-500">Total income</p>
        <p className="mt-1 text-2xl font-semibold text-emerald-600 dark:text-emerald-400">
          {formatCurrency(totalIncome)}
        </p>
      </div>
      <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        <p className="text-xs text-neutral-500">Total expenses</p>
        <p className="mt-1 text-2xl font-semibold">
          {formatCurrency(totalExpenses)}
        </p>
      </div>
      <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        <p className="text-xs text-neutral-500">Net</p>
        <p
          className={`mt-1 text-2xl font-semibold ${
            net >= 0
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-red-600 dark:text-red-400"
          }`}
        >
          {formatCurrency(net)}
        </p>
      </div>
      <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        <p className="text-xs text-neutral-500">Savings rate</p>
        <p className="mt-1 text-2xl font-semibold">
          {totalIncome === 0 ? "—" : `${savingsRate}%`}
        </p>
      </div>
    </div>
  );
}
