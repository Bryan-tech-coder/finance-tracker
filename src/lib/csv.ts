import type { CategoryValue } from "@/lib/types";

export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (char === '"' && next === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && next === "\n") i++;
      row.push(field);
      field = "";
      if (row.some((cell) => cell.trim() !== "")) rows.push(row);
      row = [];
    } else {
      field += char;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field);
    if (row.some((cell) => cell.trim() !== "")) rows.push(row);
  }

  return rows;
}

const EXPENSE_KEYWORDS: [RegExp, CategoryValue][] = [
  [/uber|lyft|taxi|gas|shell|texaco|parking/i, "TRANSPORT"],
  [/walmart|target|amazon|costco|mall/i, "SHOPPING"],
  [/restaurant|grocery|supermarket|starbucks|mcdonald|food|cafe/i, "FOOD"],
  [/rent|mortgage|hoa/i, "HOUSING"],
  [/electric|water bill|internet|phone bill|utility|utilities/i, "UTILITIES"],
  [/netflix|spotify|movie|cinema|game|concert/i, "ENTERTAINMENT"],
  [/pharmacy|doctor|clinic|hospital|health|cvs|walgreens/i, "HEALTH"],
  [/tuition|school|university|course|book/i, "EDUCATION"],
];

const INCOME_KEYWORDS: [RegExp, CategoryValue][] = [
  [/payroll|salary|paycheck/i, "SALARY"],
  [/freelance|contract|invoice|upwork|fiverr/i, "FREELANCE"],
];

export function guessCategory(
  description: string,
  isIncome: boolean
): CategoryValue {
  const keywords = isIncome ? INCOME_KEYWORDS : EXPENSE_KEYWORDS;
  for (const [pattern, category] of keywords) {
    if (pattern.test(description)) return category;
  }
  return isIncome ? "OTHER_INCOME" : "OTHER";
}
