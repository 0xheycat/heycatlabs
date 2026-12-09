import { ArrowUpRight } from 'lucide-react';
import CommandPalette from './CommandPalette';
import MobileNav from './MobileNav';
import ThemeToggle from './ThemeToggle';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.siteHeader}>
      <a className={styles.wordmark} href="/#top" aria-label="0xheycat home">
        <span>/</span>heycat<span>/labs</span><i aria-hidden="true" />
      </a>

      <nav className={styles.siteNav} aria-label="Primary navigation">
        <a href="/#systems">Work</a>
        <a href="/#workflow">Process</a>
        <a href="/#activity">Activity</a>
        <a href="/#connect">Links</a>
      </nav>

      <div className={styles.headerActions}>
        <CommandPalette />
        <ThemeToggle />
        <a
          className={styles.headerLink}
          href="https://github.com/0xheycat"
          target="_blank"
          rel="me noreferrer"
        >
          GitHub <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <MobileNav />
      </div>
    </header>
  );
}
