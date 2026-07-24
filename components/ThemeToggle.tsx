"use client";

import { Laptop, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import styles from './ThemeToggle.module.css';

type Theme = 'system' | 'dark' | 'light';

const themes: Array<{ value: Theme; label: string; icon: typeof Moon }> = [
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'system', label: 'System', icon: Laptop },
];

function resolveTheme(theme: Theme) {
  if (theme !== 'system') return theme;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('system');

  useEffect(() => {
    const saved = (localStorage.getItem('theme') as Theme | null) ?? 'system';
    setTheme(saved);
    document.documentElement.dataset.theme = resolveTheme(saved);

    const media = window.matchMedia('(prefers-color-scheme: light)');
    const handleChange = () => {
      if ((localStorage.getItem('theme') ?? 'system') === 'system') {
        document.documentElement.dataset.theme = resolveTheme('system');
      }
    };

    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  function selectTheme(next: Theme) {
    setTheme(next);
    localStorage.setItem('theme', next);
    document.documentElement.dataset.theme = resolveTheme(next);
  }

  return (
    <div className={styles.themeSwitch} role="group" aria-label="Theme selector">
      {themes.map(({ value, label, icon: Icon }) => (
        <button
          className={theme === value ? styles.active : undefined}
          key={value}
          type="button"
          onClick={() => selectTheme(value)}
          aria-label={`${label} theme`}
          aria-pressed={theme === value}
          title={`${label} theme`}
        >
          <Icon size={14} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
