import { describe, expect, it } from "vitest";
import { calculateEmi } from "./emi.js";

describe("calculateEmi", () => {
  it("calculates EMI for a standard loan", () => {
    const result = calculateEmi(500000, 8.5, 60);
    expect(result.emi).toBeCloseTo(10258.27, 1);
    expect(result.totalInterest).toBeCloseTo(result.totalPayment - 500000, 8);
  });

  it("handles a zero-interest loan", () => {
    const result = calculateEmi(120000, 0, 12);
    expect(result.emi).toBe(10000);
    expect(result.totalInterest).toBe(0);
    expect(result.totalPayment).toBe(120000);
  });

  it("rejects a zero or negative principal", () => {
    expect(() => calculateEmi(0, 8, 12)).toThrow("Loan amount");
    expect(() => calculateEmi(-1, 8, 12)).toThrow("Loan amount");
  });

  it("rejects a negative interest rate", () => {
    expect(() => calculateEmi(10000, -1, 12)).toThrow("Interest rate");
  });

  it("rejects a zero or negative tenure", () => {
    expect(() => calculateEmi(10000, 8, 0)).toThrow("Tenure");
    expect(() => calculateEmi(10000, 8, -2)).toThrow("Tenure");
  });

  it("rejects non-finite inputs", () => {
    expect(() => calculateEmi(Infinity, 8, 12)).toThrow("finite");
  });
});