import { z } from "zod";
import type { CategoryValue, TransactionTypeValue } from "@/lib/types";

const TRANSACTION_TYPE_VALUES = [
  "INCOME",
  "EXPENSE",
] as const satisfies readonly TransactionTypeValue[];

const CATEGORY_VALUES = [
  "HOUSING",
  "FOOD",
  "TRANSPORT",
  "UTILITIES",
  "ENTERTAINMENT",
  "HEALTH",
  "SHOPPING",
  "EDUCATION",
  "SALARY",
  "FREELANCE",
  "OTHER_INCOME",
  "OTHER",
] as const satisfies readonly CategoryValue[];

export const transactionSchema = z.object({
  type: z.enum(TRANSACTION_TYPE_VALUES),
  category: z.enum(CATEGORY_VALUES),
  amount: z.number().positive("Amount must be greater than 0"),
  description: z.string().trim().min(1, "Description is required"),
  date: z.string().min(1, "Date is required"),
});

export type TransactionFormValues = z.infer<typeof transactionSchema>;

export const goalSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  targetAmount: z.coerce.number().positive("Target must be greater than 0"),
  targetDate: z.string().optional(),
});

export type GoalFormValues = z.infer<typeof goalSchema>;

export const contributionSchema = z.object({
  amount: z.coerce.number().positive("Amount must be greater than 0"),
});
