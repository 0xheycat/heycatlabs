'use client';

import { useEffect, useState } from 'react';
import { AlertCircle, Check, Copy } from 'lucide-react';
import styles from './CopyCommandButton.module.css';

async function copyText(text: string): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.clipboard) {
    return false;
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export default function CopyCommandButton({
  value,
  label = 'Copy',
  copiedLabel = 'Copied',
  className,
  ariaLabel,
}: {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  ariaLabel?: string;
}) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [copies, setCopies] = useState(0);

  useEffect(() => {
    if (state === 'idle') return;
    const timeout = window.setTimeout(() => setState('idle'), 1700);
    return () => window.clearTimeout(timeout);
  }, [state, copies]);

  async function handleCopy() {
    const ok = await copyText(value);
    if (ok) {
      setState('copied');
      setCopies((count) => count + 1);
    } else {
      setState('failed');
    }
  }

  const isCopied = state === 'copied';
  const activeConfirmLabel = state === 'failed' ? 'Failed' : copiedLabel;

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        data-state={state}
        className={`${styles.copyConfirmBtn}${className ? ` ${className}` : ''}`}
        aria-label={ariaLabel ?? `Copy ${value}`}
      >
        <span
          className={styles.copyConfirmGlyph}
          data-bump={isCopied ? (copies % 2 ? 'a' : 'b') : undefined}
          aria-hidden="true"
        >
          {isCopied ? (
            <Check size={13} strokeWidth={2.3} />
          ) : state === 'failed' ? (
            <AlertCircle size={13} strokeWidth={2.3} />
          ) : (
            <Copy size={13} strokeWidth={2.1} />
          )}
        </span>
        <span className={styles.copyConfirmLabel} aria-hidden="true">
          <span className={styles.copyConfirmText} data-active={state === 'idle'}>
            {label}
          </span>
          <span className={styles.copyConfirmText} data-active={state !== 'idle'}>
            {activeConfirmLabel}
          </span>
        </span>
      </button>
      <span role="status" aria-live="polite" className={styles.copyConfirmStatus}>
        {isCopied
          ? `${value} copied to clipboard`
          : state === 'failed'
            ? 'Copy failed. Select and copy manually.'
            : ''}
      </span>
    </>
  );
}
