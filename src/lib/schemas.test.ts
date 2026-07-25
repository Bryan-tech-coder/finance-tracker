import { describe, expect, it } from "vitest";
import {
  contributionSchema,
  goalSchema,
  transactionSchema,
} from "@/lib/schemas";

describe("transactionSchema", () => {
  const validInput = {
    type: "EXPENSE",
    category: "FOOD",
    amount: 42.5,
    description: "Groceries",
    date: "2024-01-01",
  };

  it("accepts valid input", () => {
    const result = transactionSchema.safeParse(validInput);
    expect(result.success).toBe(true);
  });

  it("rejects an amount of 0", () => {
    const result = transactionSchema.safeParse({ ...validInput, amount: 0 });
    expect(result.success).toBe(false);
  });

  it("rejects a negative amount", () => {
    const result = transactionSchema.safeParse({
      ...validInput,
      amount: -10,
    });
    expect(result.success).toBe(false);
  });

  it("fails when description is missing", () => {
    const withoutDescription: Record<string, unknown> = { ...validInput };
    delete withoutDescription.description;
    const result = transactionSchema.safeParse(withoutDescription);
    expect(result.success).toBe(false);
  });
});

describe("goalSchema", () => {
  it("coerces targetAmount from a string", () => {
    const result = goalSchema.safeParse({
      name: "Emergency fund",
      targetAmount: "1000",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.targetAmount).toBe(1000);
    }
  });

  it("rejects a non-positive targetAmount", () => {
    const result = goalSchema.safeParse({
      name: "Emergency fund",
      targetAmount: "0",
    });
    expect(result.success).toBe(false);
  });
});

describe("contributionSchema", () => {
  it("coerces amount from a string", () => {
    const result = contributionSchema.safeParse({ amount: "50" });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.amount).toBe(50);
    }
  });

  it("rejects a non-positive amount", () => {
    const result = contributionSchema.safeParse({ amount: "-5" });
    expect(result.success).toBe(false);
  });
});
