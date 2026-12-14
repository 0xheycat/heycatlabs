'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { CompleteSpinnerButton, type CompleteButtonState } from '@/components/microkit';
import styles from './ContactForm.module.css';

type FormValues = {
  name: string;
  email: string;
  scope: string;
  budget: string;
  message: string;
  website: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const SCOPES = [
  'MCP Server / AI Tooling',
  'Production Hardening (ProdSeal)',
  'Visual QA & Frontend Polish',
  'Web3 / Onchain Utility',
  'Advisory / Other',
] as const;

const BUDGETS = [
  'Not specified',
  '< $2,000',
  '$2,000 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const initialValues: FormValues = {
  name: '',
  email: '',
  scope: SCOPES[0],
  budget: BUDGETS[0],
  message: '',
  website: '',
};

function validateField(field: keyof FormValues, value: string): string | undefined {
  const trimmed = value.trim();
  if (field === 'name' && trimmed.length < 2) {
    return 'Enter your name (at least 2 characters).';
  }
  if (field === 'email' && !EMAIL_RE.test(trimmed)) {
    return 'Enter a valid email address so I can reply.';
  }
  if (field === 'message' && trimmed.length < 20) {
    return 'Share at least 20 characters about the scope, repo, or timeline.';
  }
  return undefined;
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [shakeCount, setShakeCount] = useState(0);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (status !== 'sent') return;
    const timer = window.setTimeout(() => setStatus('idle'), 2600);
    return () => window.clearTimeout(timer);
  }, [status]);

  function updateField(field: keyof FormValues, nextValue: string) {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      const nextErr = validateField(field, nextValue);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
    if (status === 'error') {
      setStatus('idle');
      setServerMessage('');
    }
  }

  function handleBlur(field: keyof FormValues) {
    const err = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'submitting' || status === 'sent') return;

    const nextErrors: FormErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
    };

    const hasError = Boolean(nextErrors.name || nextErrors.email || nextErrors.message);
    if (hasError) {
      setErrors(nextErrors);
      setShakeCount((count) => count + 1);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setStatus('submitting');
    setServerMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setStatus('error');
        setServerMessage(data.error ?? 'Unable to send inquiry right now. Please try again.');
        return;
      }

      setStatus('sent');
      setValues(initialValues);
      setErrors({});
      setServerMessage('Inquiry received. Expect a reply within 24–48 hours.');
    } catch {
      setStatus('error');
      setServerMessage('Network error while sending inquiry. Please try again.');
    }
  }

  const shakeToken = shakeCount > 0 ? (shakeCount % 2 ? 'a' : 'b') : undefined;
  const buttonState: CompleteButtonState =
    status === 'submitting' ? 'loading' : status === 'sent' ? 'done' : 'idle';

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate aria-label="Project inquiry form">
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => updateField('website', e.target.value)}
        />
      </div>

      <div className={styles.row}>
        <div className={styles.field} data-shake={errors.name ? shakeToken : undefined}>
          <label htmlFor="contact-name">Name</label>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
            value={values.name}
            onChange={(e) => updateField('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
          />
          {errors.name ? (
            <span id="contact-name-error" className={styles.errorText}>
              {errors.name}
            </span>
          ) : null}
        </div>

        <div className={styles.field} data-shake={errors.email ? shakeToken : undefined}>
          <label htmlFor="contact-email">Work email</label>
          <input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
          />
          {errors.email ? (
            <span id="contact-email-error" className={styles.errorText}>
              {errors.email}
            </span>
          ) : null}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="contact-scope">Project scope</label>
          <select
            id="contact-scope"
            name="scope"
            value={values.scope}
            onChange={(e) => updateField('scope', e.target.value)}
          >
            {SCOPES.map((scope) => (
              <option key={scope} value={scope}>
                {scope}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-budget">Budget range (optional)</label>
          <select
            id="contact-budget"
            name="budget"
            value={values.budget}
            onChange={(e) => updateField('budget', e.target.value)}
          >
            {BUDGETS.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.field} data-shake={errors.message ? shakeToken : undefined}>
        <label htmlFor="contact-message">Project brief</label>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder="Briefly describe what you are building, key technical goals, and target timeline..."
          value={values.message}
          onChange={(e) => updateField('message', e.target.value)}
          onBlur={() => handleBlur('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
        />
        {errors.message ? (
          <span id="contact-message-error" className={styles.errorText}>
            {errors.message}
          </span>
        ) : null}
      </div>

      <div className={styles.footer}>
        <CompleteSpinnerButton
          state={buttonState}
          loadingAriaLabel="Sending project inquiry"
          doneAriaLabel="Project inquiry sent"
          idleLabel={
            <>
              <Send size={14} aria-hidden="true" />
              Send project inquiry
            </>
          }
        />

        <div className={styles.feedback} role="status" aria-live="polite">
          {serverMessage && status !== 'error' ? (
            <span className={styles.successText}>
              <CheckCircle2 size={15} aria-hidden="true" />
              {serverMessage}
            </span>
          ) : null}
          {status === 'error' ? <span className={styles.errorText}>{serverMessage}</span> : null}
        </div>
      </div>
    </form>
  );
}
