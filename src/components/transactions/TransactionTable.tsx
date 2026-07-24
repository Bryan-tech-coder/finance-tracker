"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CATEGORY_LABELS, type TransactionItem } from "@/lib/types";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function TransactionTable({
  transactions,
  onRowClick,
}: {
  transactions: TransactionItem[];
  onRowClick: (transaction: TransactionItem) => void;
}) {
  if (transactions.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-neutral-200 p-8 text-center text-sm text-neutral-400 dark:border-neutral-800">
        No transactions yet. Add one or import a CSV.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-800">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Category</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((t) => (
            <TableRow
              key={t.id}
              onClick={() => onRowClick(t)}
              className="cursor-pointer"
            >
              <TableCell className="whitespace-nowrap text-neutral-500">
                {formatDate(t.date)}
              </TableCell>
              <TableCell>{t.description}</TableCell>
              <TableCell className="text-neutral-500">
                {CATEGORY_LABELS[t.category]}
              </TableCell>
              <TableCell
                className={`text-right font-medium whitespace-nowrap ${
                  t.type === "INCOME"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-neutral-900 dark:text-neutral-100"
                }`}
              >
                {t.type === "INCOME" ? "+" : "-"}
                {formatCurrency(t.amount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
