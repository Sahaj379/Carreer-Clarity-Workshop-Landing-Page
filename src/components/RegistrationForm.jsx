import React, { useRef, useState } from 'react';

const STAGES = ['Student', 'Early career', 'Career change'];
const INITIAL = { name: '', email: '', stage: '', consent: false };
const FIELD_ORDER = ['name', 'email', 'stage', 'consent'];

export function validateFields(values) {
  const errors = {};
  const name = values.name.trim();
  if (name.length < 2 || name.length > 80) {
    errors.name = 'Enter your full name (2–80 characters).';
  }
  if (values.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address, for example alex@example.com.';
  }
  if (!STAGES.includes(values.stage)) {
    errors.stage = 'Select your career stage.';
  }
  if (values.consent !== true) {
    errors.consent = 'Please agree to be contacted about the workshop.';
  }
  return errors;
}

export default function RegistrationForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState(null);
  const refs = {
    name: useRef(null),
    email: useRef(null),
    stage: useRef(null),
    consent: useRef(null),
  };

  const handleChange = (event) => {
    const { name, type, checked, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (pending) return;
    setStatus(null);

    const found = validateFields(values);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((key) => found[key]);
    if (firstInvalid) {
      refs[firstInvalid].current.focus();
      return;
    }

    setPending(true);
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email,
          stage: values.stage,
          consent: values.consent,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        setStatus({ type: 'success', message: data.message || 'Registration interest confirmed for this preview.' });
        setValues(INITIAL);
      } else {
        setStatus({
          type: 'error',
          message: `${data.error || 'The server rejected the submission.'} Please review the form and try again.`,
        });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Network problem: we could not reach the server. Please try again.' });
    } finally {
      setPending(false);
    }
  };

  const describe = (key) => (errors[key] ? `${key}-error` : undefined);

  return (
    <section className="register container" id="registration" aria-labelledby="register-title">
      <div className="register__panel">
        <h2 id="register-title">Register your interest</h2>
        <p className="register__meta">Free online workshop • Date to be confirmed</p>
        <p className="register__notice">Preview only — no registration data is retained or sent.</p>
        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              ref={refs.name}
              value={values.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={describe('name')}
            />
            {errors.name && <p className="error" id="name-error">{errors.name}</p>}
          </div>
          <div className="field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              ref={refs.email}
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={describe('email')}
            />
            {errors.email && <p className="error" id="email-error">{errors.email}</p>}
          </div>
          <div className="field">
            <label htmlFor="stage">Career stage</label>
            <select
              id="stage"
              name="stage"
              ref={refs.stage}
              value={values.stage}
              onChange={handleChange}
              aria-invalid={Boolean(errors.stage)}
              aria-describedby={describe('stage')}
            >
              <option value="">Select one</option>
              {STAGES.map((stage) => <option key={stage} value={stage}>{stage}</option>)}
            </select>
            {errors.stage && <p className="error" id="stage-error">{errors.stage}</p>}
          </div>
          <div className="field field--check">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              ref={refs.consent}
              checked={values.consent}
              onChange={handleChange}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={describe('consent')}
            />
            <label htmlFor="consent">I agree to be contacted about the workshop.</label>
            {errors.consent && <p className="error" id="consent-error">{errors.consent}</p>}
          </div>
          <button className="button button--block" type="submit" disabled={pending} aria-disabled={pending}>
            {pending ? 'Submitting…' : 'Submit registration'}
          </button>
        </form>
        <div className="status" aria-live="polite" role="status">
          {status && status.type === 'success' && <p className="success">{status.message}</p>}
        </div>
        <div className="status" role="alert">
          {status && status.type === 'error' && <p className="error">{status.message}</p>}
        </div>
      </div>
    </section>
  );
}
