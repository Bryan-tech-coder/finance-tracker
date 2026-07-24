import type { CategoryValue } from "@/lib/types";

// Validated categorical palette (see dataviz skill references/palette.md).
// OTHER categories use a muted neutral instead of a 9th categorical slot.
export const CATEGORY_COLORS: Record<CategoryValue, string> = {
  HOUSING: "#2a78d6",
  FOOD: "#eb6834",
  TRANSPORT: "#1baf7a",
  UTILITIES: "#eda100",
  ENTERTAINMENT: "#e87ba4",
  HEALTH: "#008300",
  SHOPPING: "#4a3aa7",
  EDUCATION: "#e34948",
  OTHER: "#898781",
  SALARY: "#2a78d6",
  FREELANCE: "#4a3aa7",
  OTHER_INCOME: "#898781",
};

export const INCOME_COLOR = "#008300";
export const EXPENSE_COLOR = "#e34948";
