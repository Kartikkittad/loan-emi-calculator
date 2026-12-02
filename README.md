# EMI Calculator

Simple loan EMI calculator built with React + Vite.

Demo: https://codesandbox.io/p/github/Kartikkittad/loan-emi-calculator

## Features

- Enter loan amount, interest rate (yearly) and tenure (in months)
- Shows monthly EMI, total interest and total amount payable
- Validates input:
  - amount between 1,000 and 10,00,00,000
  - rate between 0 and 50 (0 works too)
  - tenure between 1 and 360 months, whole numbers only

## Formula

```
EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
```

P is the loan amount, r is the monthly rate (yearly rate / 12 / 100) and n is the number of months.

## Running it

```
npm install
npm run dev
```

Tests: `npm test`
Build: `npm run build`

## Files

- `src/EmiCalculator.jsx` - the calculator component
- `src/emi.js` - EMI calculation and validation
- `src/emi.test.js` - tests
- `src/styles.css` - styles
