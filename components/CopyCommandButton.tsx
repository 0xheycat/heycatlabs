'use client';

import { useState } from 'react';
import { AlertCircle, Check, Copy } from 'lucide-react';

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

  async function handleCopy() {
    const ok = await copyText(value);
    setState(ok ? 'copied' : 'failed');
    window.setTimeout(() => setState('idle'), 1800);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className={className}
        aria-label={ariaLabel ?? `Copy ${value}`}
      >
        {state === 'copied' ? (
          <Check size={13} aria-hidden="true" />
        ) : state === 'failed' ? (
          <AlertCircle size={13} aria-hidden="true" />
        ) : (
          <Copy size={13} aria-hidden="true" />
        )}
        <span>
          {state === 'copied' ? copiedLabel : state === 'failed' ? 'Failed' : label}
        </span>
      </button>
      <span
        role="status"
        aria-live="polite"
        style={{
          position: 'absolute',
          width: 1,
          height: 1,
          overflow: 'hidden',
          clipPath: 'inset(50%)',
          whiteSpace: 'nowrap',
        }}
      >
        {state === 'copied'
          ? `${value} copied to clipboard`
          : state === 'failed'
            ? 'Copy failed. Select and copy manually.'
            : ''}
      </span>
    </>
  );
}
