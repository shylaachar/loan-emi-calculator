import { useMemo, useState } from "react";
import { calculateEmi } from "./emi.js";

const LIMITS = {
  amount: 1_000_000_000,
  rate: 100,
  years: 50
};

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2
});

function validate(values) {
  const errors = {};
  const amount = Number(values.amount);
  const rate = Number(values.rate);
  const years = Number(values.years);

  if (values.amount.trim() === "" || !Number.isFinite(amount) || amount <= 0) {
    errors.amount = "Enter a loan amount greater than ₹0.";
  } else if (amount > LIMITS.amount) {
    errors.amount = "Loan amount cannot exceed ₹1,00,00,00,000.";
  }

  if (values.rate.trim() === "" || !Number.isFinite(rate) || rate < 0) {
    errors.rate = "Enter an annual interest rate of 0% or more.";
  } else if (rate > LIMITS.rate) {
    errors.rate = "Interest rate cannot exceed 100%.";
  }

  if (values.years.trim() === "" || !Number.isFinite(years) || years <= 0) {
    errors.years = "Enter a tenure greater than 0 years.";
  } else if (years > LIMITS.years) {
    errors.years = "Tenure cannot exceed 50 years.";
  }

  return errors;
}

export default function EmiCalculator() {
  const [values, setValues] = useState({ amount: "500000", rate: "8.5", years: "5" });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => validate(values), [values]);
  const hasErrors = Object.keys(errors).length > 0;
  const result = useMemo(() => {
    if (hasErrors) return null;
    return calculateEmi(Number(values.amount), Number(values.rate), Number(values.years) * 12);
  }, [values, hasErrors]);

  function update(field, value) {
    setValues(current => ({ ...current, [field]: value }));
    setSubmitted(false);
  }

  function showError(field) {
    return (touched[field] || submitted) ? errors[field] : "";
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    if (!hasErrors) {
      setTouched({ amount: true, rate: true, years: true });
    }
  }

  return (
    <main className="page">
      <section className="calculator" aria-labelledby="page-title">
        <p className="eyebrow">FINANCIAL TOOL</p>
        <h1 id="page-title">Loan EMI Calculator</h1>
        <p className="intro">Estimate your monthly instalment and the total interest payable.</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="amount">Loan amount (₹)</label>
            <input
              id="amount" name="amount" type="number" min="1" step="any"
              inputMode="decimal" value={values.amount}
              onChange={e => update("amount", e.target.value)}
              onBlur={() => setTouched(p => ({ ...p, amount: true }))}
              aria-invalid={Boolean(showError("amount"))}
              aria-describedby={showError("amount") ? "amount-error" : undefined}
            />
            {showError("amount") && <p className="error" id="amount-error">{showError("amount")}</p>}
          </div>

          <div className="field">
            <label htmlFor="rate">Annual interest rate (%)</label>
            <input
              id="rate" name="rate" type="number" min="0" max="100" step="any"
              inputMode="decimal" value={values.rate}
              onChange={e => update("rate", e.target.value)}
              onBlur={() => setTouched(p => ({ ...p, rate: true }))}
              aria-invalid={Boolean(showError("rate"))}
              aria-describedby={showError("rate") ? "rate-error" : undefined}
            />
            {showError("rate") && <p className="error" id="rate-error">{showError("rate")}</p>}
          </div>

          <div className="field">
            <label htmlFor="years">Tenure (years)</label>
            <input
              id="years" name="years" type="number" min="0.01" max="50" step="any"
              inputMode="decimal" value={values.years}
              onChange={e => update("years", e.target.value)}
              onBlur={() => setTouched(p => ({ ...p, years: true }))}
              aria-invalid={Boolean(showError("years"))}
              aria-describedby={showError("years") ? "years-error" : undefined}
            />
            {showError("years") && <p className="error" id="years-error">{showError("years")}</p>}
          </div>

          <button type="submit">Calculate EMI</button>
        </form>

        <section className="results" aria-live="polite" aria-label="Calculation results">
          <div className="result-primary">
            <span>Monthly EMI</span>
            <strong>{result ? money.format(result.emi) : "—"}</strong>
          </div>
          <div className="result-row">
            <span>Total interest</span>
            <strong>{result ? money.format(result.totalInterest) : "—"}</strong>
          </div>
          <div className="result-row">
            <span>Total payment</span>
            <strong>{result ? money.format(result.totalPayment) : "—"}</strong>
          </div>
          {hasErrors && <p className="hint">Enter valid values to view the calculation.</p>}
        </section>
        <p className="disclaimer">Estimate only. Actual repayment amounts may vary by lender, fees and rounding.</p>
      </section>
    </main>
  );
}