// EMI formula: P * r * (1 + r)^n / ((1 + r)^n - 1), r = monthly rate
export function calculateEmi(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  const emi =
    r === 0
      ? principal / months
      : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const totalPayment = emi * months;
  return {
    emi,
    totalPayment,
    totalInterest: totalPayment - principal,
  };
}

export const LIMITS = {
  amount: { min: 1000, max: 100000000 },
  rate: { min: 0, max: 50 },
  tenure: { min: 1, max: 360 },
};

export function validate({ amount, rate, tenure }) {
  const errors = {};
  const check = (key, raw, label, { integer = false } = {}) => {
    const { min, max } = LIMITS[key];
    if (String(raw).trim() === '') return (errors[key] = `${label} is required`);
    const n = Number(raw);
    if (!Number.isFinite(n)) return (errors[key] = `${label} must be a number`);
    if (integer && !Number.isInteger(n)) return (errors[key] = `${label} must be a whole number`);
    if (n < min || n > max)
      errors[key] = `${label} must be between ${min.toLocaleString('en-IN')} and ${max.toLocaleString('en-IN')}`;
  };
  check('amount', amount, 'Loan amount');
  check('rate', rate, 'Interest rate');
  check('tenure', tenure, 'Tenure', { integer: true });
  return errors;
}
