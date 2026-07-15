import { ArrowUpRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  return (
    <header className="site-header">
      <a className="wordmark" href="/#top" aria-label="0xheycat home">
        <span>/</span>heycat<span>/labs</span><i aria-hidden="true" />
      </a>

      <nav className="site-nav" aria-label="Primary navigation">
        <a href="/#systems">Work</a>
        <a href="/#workflow">Process</a>
        <a href="/#activity">Activity</a>
        <a href="/#connect">Links</a>
      </nav>

      <div className="header-actions">
        <ThemeToggle />
        <a
          className="header-link"
          href="https://github.com/0xheycat"
          target="_blank"
          rel="me noreferrer"
        >
          GitHub <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
