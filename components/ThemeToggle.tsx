'use client';

import { Laptop, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import styles from './ThemeToggle.module.css';

type Theme = 'system' | 'dark' | 'light';

const themes: Array<{ value: Theme; label: string; icon: typeof Moon }> = [
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'system', label: 'System', icon: Laptop },
];

let switchCount = 0;

function resolveTheme(theme: Theme): 'dark' | 'light' {
  if (theme !== 'system') return theme;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function applyThemeWithoutFlash(resolved: 'dark' | 'light') {
  const root = document.documentElement;
  root.classList.add('theme-switching');
  root.dataset.theme = resolved;
  root.style.colorScheme = resolved;
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      root.classList.remove('theme-switching');
    });
  });
}

function circleClipFrom(element: HTMLElement): string[] {
  const rect = element.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  return [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`];
}

function readStoredTheme(): Theme {
  try {
    const stored = window.localStorage.getItem('theme');
    if (stored === 'dark' || stored === 'light' || stored === 'system') {
      return stored;
    }
    return 'system';
  } catch {
    return 'system';
  }
}

function writeStoredTheme(theme: Theme): boolean {
  try {
    window.localStorage.setItem('theme', theme);
    return true;
  } catch {
    return false;
  }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('system');

  useEffect(() => {
    const saved = readStoredTheme();
    setTheme(saved);
    const resolved = resolveTheme(saved);
    document.documentElement.dataset.theme = resolved;
    document.documentElement.style.colorScheme = resolved;

    const media = window.matchMedia('(prefers-color-scheme: light)');
    const handleChange = () => {
      if (readStoredTheme() === 'system') {
        applyThemeWithoutFlash(resolveTheme('system'));
      }
    };

    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  function selectTheme(next: Theme, trigger?: HTMLElement) {
    const prevResolved = resolveTheme(theme);
    const nextResolved = resolveTheme(next);
    writeStoredTheme(next);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (
      !trigger ||
      prevResolved === nextResolved ||
      reducedMotion ||
      typeof document.startViewTransition !== 'function'
    ) {
      setTheme(next);
      applyThemeWithoutFlash(nextResolved);
      return;
    }

    const root = document.documentElement;
    const id = String(++switchCount);
    root.dataset.themeSwitch = id;
    const clipPath = circleClipFrom(trigger);

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setTheme(next);
        root.dataset.theme = nextResolved;
        root.style.colorScheme = nextResolved;
      });
    });

    transition.ready
      .then(() => {
        root.animate(
          { clipPath },
          {
            duration: 560,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      })
      .catch(() => {});

    transition.finished
      .catch(() => {})
      .finally(() => {
        if (root.dataset.themeSwitch === id) {
          delete root.dataset.themeSwitch;
        }
      });
  }

  return (
    <div className={styles.themeSwitch} role="group" aria-label="Theme selector">
      {themes.map(({ value, label, icon: Icon }) => (
        <button
          className={theme === value ? styles.active : undefined}
          key={value}
          type="button"
          onClick={(event) => selectTheme(value, event.currentTarget)}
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
