'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import styles from './CompleteSpinnerButton.module.css';

export type CompleteButtonState = 'idle' | 'loading' | 'done';

type CompleteSpinnerButtonProps = {
  state: CompleteButtonState;
  idleLabel: ReactNode;
  loadingAriaLabel?: string;
  doneAriaLabel?: string;
  disabled?: boolean;
  className?: string;
};

export function CompleteSpinnerButton({
  state,
  idleLabel,
  loadingAriaLabel = 'Submitting',
  doneAriaLabel = 'Completed',
  disabled = false,
  className,
}: CompleteSpinnerButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const button = buttonRef.current;
    const label = labelRef.current;
    if (!button || !label) return;

    const measure = () => {
      button.style.setProperty('--complete-width', `${label.offsetWidth}px`);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(label);
    return () => observer.disconnect();
  }, []);

  return (
    <button
      ref={buttonRef}
      type="submit"
      data-state={state}
      disabled={disabled || state === 'loading'}
      aria-busy={state === 'loading'}
      aria-label={
        state === 'loading'
          ? loadingAriaLabel
          : state === 'done'
            ? doneAriaLabel
            : undefined
      }
      className={`${styles.completeButton}${className ? ` ${className}` : ''}`}
    >
      <span className={styles.completeLabel} ref={labelRef}>
        {idleLabel}
      </span>
      <span className={styles.completeSpinner} aria-hidden="true">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4">
          <circle cx="10" cy="10" r="8.8" strokeOpacity="0.24" />
          <circle cx="10" cy="10" r="8.8" strokeLinecap="round" strokeDasharray="15.48 55.29" />
        </svg>
      </span>
      <svg
        className={styles.completeCheck}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} />
      </svg>
    </button>
  );
}
