"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { parseCsv, guessCategory } from "@/lib/csv";
import { CATEGORY_LABELS, type TransactionItem } from "@/lib/types";
import { importTransactions } from "@/lib/actions/transactions";

type PreviewRow = Pick<
  TransactionItem,
  "type" | "category" | "amount" | "description" | "date"
>;

function findColumn(header: string[], candidates: string[]): number {
  const normalized = header.map((h) => h.trim().toLowerCase());
  for (const candidate of candidates) {
    const index = normalized.indexOf(candidate);
    if (index !== -1) return index;
  }
  return -1;
}

function parseRows(text: string): { rows: PreviewRow[]; error?: string } {
  const table = parseCsv(text);
  if (table.length < 2) {
    return { rows: [], error: "The file has no data rows." };
  }

  const [header, ...dataRows] = table;
  const dateIdx = findColumn(header, ["date"]);
  const descIdx = findColumn(header, ["description", "memo", "desc"]);
  const amountIdx = findColumn(header, ["amount"]);

  if (dateIdx === -1 || descIdx === -1 || amountIdx === -1) {
    return {
      rows: [],
      error: "CSV must have date, description, and amount columns.",
    };
  }

  const rows: PreviewRow[] = [];
  for (const row of dataRows) {
    const rawAmount = Number(row[amountIdx]?.replace(/[^0-9.-]/g, ""));
    if (!row[dateIdx] || !row[descIdx] || Number.isNaN(rawAmount)) continue;

    const date = new Date(row[dateIdx]);
    if (Number.isNaN(date.getTime())) continue;

    const isIncome = rawAmount > 0;
    const description = row[descIdx].trim();

    rows.push({
      type: isIncome ? "INCOME" : "EXPENSE",
      category: guessCategory(description, isIncome),
      amount: Math.abs(rawAmount),
      description,
      date: date.toISOString().slice(0, 10),
    });
  }

  return { rows };
}

export function CsvImportDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [rows, setRows] = useState<PreviewRow[]>([]);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  function reset() {
    setRows([]);
    setFileName(null);
    setError(undefined);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setError(undefined);

    const text = await file.text();
    const result = parseRows(text);

    if (result.error) {
      setError(result.error);
      setRows([]);
      return;
    }
    if (result.rows.length === 0) {
      setError("No valid rows found in this file.");
      setRows([]);
      return;
    }

    setRows(result.rows);
  }

  async function handleImport() {
    setIsSubmitting(true);
    setError(undefined);

    const result = await importTransactions(rows);

    setIsSubmitting(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    onOpenChange(false);
    reset();
    router.refresh();
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) reset();
      }}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Import transactions from CSV</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          <p className="text-sm text-neutral-500">
            Expects columns <code>date</code>, <code>description</code>, and{" "}
            <code>amount</code>. Negative amounts are treated as expenses,
            positive as income. Categories are guessed from the description
            and can be edited afterward.
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileChange}
            className="text-sm file:mr-3 file:rounded-md file:border file:border-neutral-300 file:bg-transparent file:px-3 file:py-1.5 file:text-sm dark:file:border-neutral-700"
          />

          {error && <p className="text-sm text-red-600">{error}</p>}

          {rows.length > 0 && !error && (
            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium">
                {fileName}: {rows.length} transaction
                {rows.length === 1 ? "" : "s"} found
              </p>
              <div className="max-h-48 overflow-y-auto rounded-md border border-neutral-200 dark:border-neutral-800">
                <table className="w-full text-xs">
                  <tbody>
                    {rows.slice(0, 8).map((r, i) => (
                      <tr
                        key={i}
                        className="border-b border-neutral-100 last:border-0 dark:border-neutral-900"
                      >
                        <td className="px-2 py-1.5 whitespace-nowrap text-neutral-500">
                          {r.date}
                        </td>
                        <td className="px-2 py-1.5">{r.description}</td>
                        <td className="px-2 py-1.5 whitespace-nowrap text-neutral-500">
                          {CATEGORY_LABELS[r.category]}
                        </td>
                        <td className="px-2 py-1.5 text-right whitespace-nowrap">
                          {r.type === "INCOME" ? "+" : "-"}
                          {r.amount.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {rows.length > 8 && (
                <p className="text-xs text-neutral-400">
                  + {rows.length - 8} more
                </p>
              )}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            type="button"
            onClick={handleImport}
            disabled={rows.length === 0 || isSubmitting}
          >
            {isSubmitting ? "Importing..." : `Import ${rows.length || ""} transactions`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
