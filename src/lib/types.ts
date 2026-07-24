export type TransactionTypeValue = "INCOME" | "EXPENSE";

export type CategoryValue =
  | "HOUSING"
  | "FOOD"
  | "TRANSPORT"
  | "UTILITIES"
  | "ENTERTAINMENT"
  | "HEALTH"
  | "SHOPPING"
  | "EDUCATION"
  | "SALARY"
  | "FREELANCE"
  | "OTHER_INCOME"
  | "OTHER";

export const EXPENSE_CATEGORIES: { value: CategoryValue; label: string }[] = [
  { value: "HOUSING", label: "Housing" },
  { value: "FOOD", label: "Food" },
  { value: "TRANSPORT", label: "Transport" },
  { value: "UTILITIES", label: "Utilities" },
  { value: "ENTERTAINMENT", label: "Entertainment" },
  { value: "HEALTH", label: "Health" },
  { value: "SHOPPING", label: "Shopping" },
  { value: "EDUCATION", label: "Education" },
  { value: "OTHER", label: "Other" },
];

export const INCOME_CATEGORIES: { value: CategoryValue; label: string }[] = [
  { value: "SALARY", label: "Salary" },
  { value: "FREELANCE", label: "Freelance" },
  { value: "OTHER_INCOME", label: "Other income" },
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

export const CATEGORY_LABELS: Record<CategoryValue, string> =
  ALL_CATEGORIES.reduce(
    (acc, c) => {
      acc[c.value] = c.label;
      return acc;
    },
    {} as Record<CategoryValue, string>
  );

export type TransactionItem = {
  id: string;
  type: TransactionTypeValue;
  category: CategoryValue;
  amount: number;
  description: string;
  date: string;
};

export type SavingsGoalItem = {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string | null;
};
