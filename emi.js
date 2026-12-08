/**
 * Calculates loan EMI using the standard reducing-balance formula.
 * @param {number} principal Loan amount in currency units.
 * @param {number} annualRate Annual interest rate in percent.
 * @param {number} tenureMonths Loan tenure in months.
 * @returns {{ emi: number, totalPayment: number, totalInterest: number }}
 */
export function calculateEmi(principal, annualRate, tenureMonths) {
  if (![principal, annualRate, tenureMonths].every(Number.isFinite)) {
    throw new TypeError("All inputs must be finite numbers.");
  }
  if (principal <= 0) throw new RangeError("Loan amount must be greater than zero.");
  if (annualRate < 0) throw new RangeError("Interest rate cannot be negative.");
  if (tenureMonths <= 0) throw new RangeError("Tenure must be greater than zero.");

  const monthlyRate = annualRate / 12 / 100;
  const emi = monthlyRate === 0
    ? principal / tenureMonths
    : principal * monthlyRate * (1 + monthlyRate) ** tenureMonths /
      ((1 + monthlyRate) ** tenureMonths - 1);

  const totalPayment = emi * tenureMonths;
  return {
    emi,
    totalPayment,
    totalInterest: totalPayment - principal
  };
}