# Loan EMI Calculator

A small React web application that calculates the estimated monthly loan EMI, total interest and total repayment using the reducing-balance EMI formula.

## Features

- Inputs for loan amount (INR), annual interest rate (%) and tenure (years).
- Validates required values, positive loan amount, non-negative interest rate and positive tenure.
- Displays monthly EMI, total interest and total payment.
- Supports a 0% interest rate.
- Responsive layout and accessible input labels/error messages.
- Unit tests for the calculation function.

## Formula

For a monthly interest rate greater than zero:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:
- `P` = principal loan amount
- `r` = monthly interest rate (annual rate / 12 / 100)
- `n` = total number of monthly instalments

For a 0% interest rate, `EMI = P / n`.

## Run locally

1. Install Node.js (LTS).
2. Extract this project and open a terminal in the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite.

## Run tests and production build

```bash
npm test
npm run build
```

## Validation rules

- Loan amount must be greater than ₹0 and no more than ₹1,000,000,000.
- Annual interest rate must be between 0% and 100%.
- Tenure must be greater than 0 and no more than 50 years.
- Blank, non-numeric and non-finite values are rejected.

## Assumptions and limitations

- Tenure is entered in years and converted to months.
- Interest is treated as a fixed annual rate, compounded monthly for EMI calculation.
- Fees, taxes, prepayments, variable rates and lender-specific rounding are not included.
- Results are estimates and are not a loan offer or financial advice.

## QA test scenarios

| Scenario | Input | Expected result |
|---|---|---|
| Standard calculation | ₹5,00,000, 8.5%, 5 years | EMI approximately ₹10,258.27 |
| Zero interest | ₹1,20,000, 0%, 1 year | EMI ₹10,000; interest ₹0 |
| Zero amount | ₹0, 8%, 1 year | Validation error |
| Negative rate | ₹1,00,000, -1%, 1 year | Validation error |
| Zero tenure | ₹1,00,000, 8%, 0 years | Validation error |
| Above maximum amount | ₹1,000,000,001 | Validation error |
| Above maximum rate | 100.01% | Validation error |
| Above maximum tenure | 51 years | Validation error |

## Technology

- React
- Vite
- JavaScript
- CSS
- Vitest
