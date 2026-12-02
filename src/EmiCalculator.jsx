import { useMemo, useState } from 'react';
import { calculateEmi, validate } from './emi.js';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const FIELDS = [
  { key: 'amount', label: 'Loan amount', suffix: '₹', step: '1000', inputMode: 'numeric' },
  { key: 'rate', label: 'Interest rate (p.a.)', suffix: '%', step: '0.1', inputMode: 'decimal' },
  { key: 'tenure', label: 'Tenure', suffix: 'months', step: '1', inputMode: 'numeric' },
];

export default function EmiCalculator({ initial = { amount: '500000', rate: '8.5', tenure: '60' } }) {
  const [values, setValues] = useState(initial);
  const [touched, setTouched] = useState({});

  const errors = useMemo(() => validate(values), [values]);
  const isValid = Object.keys(errors).length === 0;

  const result = useMemo(
    () =>
      isValid
        ? calculateEmi(Number(values.amount), Number(values.rate), Number(values.tenure))
        : null,
    [isValid, values]
  );

  const update = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setTouched((t) => ({ ...t, [key]: true }));
  };

  return (
    <section className="emi" aria-labelledby="emi-title">
      <h1 id="emi-title" className="emi__title">Loan EMI Calculator</h1>

      <form className="emi__form" noValidate onSubmit={(e) => e.preventDefault()}>
        {FIELDS.map(({ key, label, suffix, step, inputMode }) => {
          const error = touched[key] && errors[key];
          return (
            <div className="field" key={key}>
              <label htmlFor={`emi-${key}`} className="field__label">{label}</label>
              <div className={`field__control${error ? ' field__control--error' : ''}`}>
                <input
                  id={`emi-${key}`}
                  type="number"
                  inputMode={inputMode}
                  step={step}
                  value={values[key]}
                  onChange={update(key)}
                  onBlur={() => setTouched((t) => ({ ...t, [key]: true }))}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `emi-${key}-error` : undefined}
                />
                <span className="field__suffix">{suffix}</span>
              </div>
              {error && (
                <p id={`emi-${key}-error`} className="field__error" role="alert">{error}</p>
              )}
            </div>
          );
        })}
      </form>

      <div className="emi__result" aria-live="polite">
        {result ? (
          <>
            <div className="emi__primary">
              <span className="emi__caption">Monthly EMI</span>
              <span className="emi__emi">{currency.format(result.emi)}</span>
            </div>
            <dl className="emi__breakdown">
              <div>
                <dt>Principal</dt>
                <dd>{currency.format(Number(values.amount))}</dd>
              </div>
              <div>
                <dt>Total interest</dt>
                <dd>{currency.format(result.totalInterest)}</dd>
              </div>
              <div>
                <dt>Total payable</dt>
                <dd>{currency.format(result.totalPayment)}</dd>
              </div>
            </dl>
          </>
        ) : (
          <p className="emi__placeholder">Enter valid values to see your EMI.</p>
        )}
      </div>
    </section>
  );
}
