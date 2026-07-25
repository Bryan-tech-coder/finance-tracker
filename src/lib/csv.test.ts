import { describe, expect, it } from "vitest";
import { guessCategory, parseCsv } from "@/lib/csv";

describe("parseCsv", () => {
  it("parses basic comma-separated rows", () => {
    const text = "date,description,amount\n2024-01-01,Coffee,5.50";
    expect(parseCsv(text)).toEqual([
      ["date", "description", "amount"],
      ["2024-01-01", "Coffee", "5.50"],
    ]);
  });

  it("parses quoted fields containing commas", () => {
    const text = '2024-01-01,"Smith, John",5.50';
    expect(parseCsv(text)).toEqual([["2024-01-01", "Smith, John", "5.50"]]);
  });

  it("parses quoted fields with escaped double quotes", () => {
    const text = '2024-01-01,"Say ""hello""",5.50';
    expect(parseCsv(text)).toEqual([
      ["2024-01-01", 'Say "hello"', "5.50"],
    ]);
  });

  it("handles CRLF line endings", () => {
    const text = "a,b\r\nc,d";
    expect(parseCsv(text)).toEqual([
      ["a", "b"],
      ["c", "d"],
    ]);
  });

  it("handles LF line endings", () => {
    const text = "a,b\nc,d";
    expect(parseCsv(text)).toEqual([
      ["a", "b"],
      ["c", "d"],
    ]);
  });

  it("skips blank lines", () => {
    const text = "a,b\n\nc,d\n\n";
    expect(parseCsv(text)).toEqual([
      ["a", "b"],
      ["c", "d"],
    ]);
  });

  it("captures a final row with no trailing newline", () => {
    const text = "a,b\nc,d";
    const rows = parseCsv(text);
    expect(rows[rows.length - 1]).toEqual(["c", "d"]);
    expect(rows).toHaveLength(2);
  });
});

describe("guessCategory", () => {
  it.each([
    ["Uber ride", "TRANSPORT"],
    ["Walmart", "SHOPPING"],
    ["Netflix", "ENTERTAINMENT"],
    ["Whole Foods grocery", "FOOD"],
    ["Rent payment", "HOUSING"],
    ["Electric bill", "UTILITIES"],
    ["CVS pharmacy", "HEALTH"],
    ["University tuition", "EDUCATION"],
  ] as const)("maps %s to %s for expenses", (description, expected) => {
    expect(guessCategory(description, false)).toBe(expected);
  });

  it.each([
    ["Payroll deposit", "SALARY"],
    ["Upwork invoice", "FREELANCE"],
  ] as const)("maps %s to %s for income", (description, expected) => {
    expect(guessCategory(description, true)).toBe(expected);
  });

  it("falls back to OTHER for unmatched expense descriptions", () => {
    expect(guessCategory("Random unmatched description", false)).toBe(
      "OTHER"
    );
  });

  it("falls back to OTHER_INCOME for unmatched income descriptions", () => {
    expect(guessCategory("Random unmatched description", true)).toBe(
      "OTHER_INCOME"
    );
  });
});
