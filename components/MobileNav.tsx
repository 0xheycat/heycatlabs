'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import styles from './MobileNav.module.css';

const navLinks = [
  { href: '/#systems', label: 'Work' },
  { href: '/#workflow', label: 'Process' },
  { href: '/#activity', label: 'Activity' },
  { href: '/#connect', label: 'Links' },
  { href: '/llms.txt', label: '/llms.txt' },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className={styles.mobileNav}>
      <button
        type="button"
        className={styles.menuButton}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
      >
        {open ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
      </button>

      {open ? (
        <nav id="mobile-nav-drawer" className={styles.drawer} aria-label="Mobile navigation">
          {navLinks.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a
            href="https://github.com/0xheycat"
            target="_blank"
            rel="me noreferrer"
            className={styles.githubLink}
            onClick={() => setOpen(false)}
          >
            GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </nav>
      ) : null}
    </div>
  );
}
