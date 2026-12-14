'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import styles from './CountUpNumber.module.css';

type CountUpNumberProps = {
  value: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  className?: string;
};

export function CountUpNumber({
  value,
  duration = 1600,
  decimals = 0,
  prefix = '',
  suffix = '',
  locale = 'en-US',
  className = '',
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);
  const [display, setDisplay] = useState(0);
  const [inView, setInView] = useState(false);

  const formatter = useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }),
    [locale, decimals],
  );

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry || entry.intersectionRatio < 0.35) return;
        observer.disconnect();
        setInView(true);
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const from = shown.current;
    const length = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : duration;
    const start = performance.now();
    let frame = 0;

    const step = () => {
      const progress = length > 0 ? Math.min(1, (performance.now() - start) / length) : 1;
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      shown.current = from + (value - from) * eased;
      setDisplay(shown.current);
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration]);

  const formattedSettled = `${prefix}${formatter.format(value)}${suffix}`;
  const formattedCurrent = `${prefix}${formatter.format(
    decimals === 0 ? Math.round(display) : display,
  )}${suffix}`;

  return (
    <span ref={ref} className={`${styles.countUp}${className ? ` ${className}` : ''}`}>
      <span className={styles.countUpValue}>{formattedSettled}</span>
      <span className={styles.countUpTicker} aria-hidden="true">
        {formattedCurrent}
      </span>
    </span>
  );
}
