import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { TransactionsView } from "@/components/transactions/TransactionsView";
import type { TransactionItem } from "@/lib/types";

export default async function TransactionsPage() {
  const session = await auth();
  const userId = session!.user.id;

  const transactions = await prisma.transaction.findMany({
    where: { userId },
    orderBy: [{ date: "desc" }, { createdAt: "desc" }],
  });

  const items: TransactionItem[] = transactions.map((t) => ({
    id: t.id,
    type: t.type,
    category: t.category,
    amount: Number(t.amount),
    description: t.description,
    date: t.date.toISOString(),
  }));

  return <TransactionsView transactions={items} />;
}
