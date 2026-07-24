"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TransactionTable } from "./TransactionTable";
import { TransactionFormDialog } from "./TransactionFormDialog";
import { CsvImportDialog } from "./CsvImportDialog";
import type { TransactionItem } from "@/lib/types";

export function TransactionsView({
  transactions,
}: {
  transactions: TransactionItem[];
}) {
  const [editing, setEditing] = useState<TransactionItem | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Transactions</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setImportOpen(true)}>
            Import CSV
          </Button>
          <Button
            onClick={() => {
              setEditing(null);
              setDialogOpen(true);
            }}
          >
            Add transaction
          </Button>
        </div>
      </div>

      <TransactionTable
        transactions={transactions}
        onRowClick={(t) => {
          setEditing(t);
          setDialogOpen(true);
        }}
      />

      <TransactionFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        transaction={editing}
      />

      <CsvImportDialog open={importOpen} onOpenChange={setImportOpen} />
    </div>
  );
}
