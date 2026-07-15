import { ArrowUpRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="0xheycat home">
        <span>/</span>heycat<span>/labs</span><i aria-hidden="true" />
      </a>

      <nav className="site-nav" aria-label="Primary navigation">
        <a href="#systems">Systems</a>
        <a href="#workflow">Workflow</a>
        <a href="#activity">Activity</a>
        <a href="#connect">Connect</a>
      </nav>

      <div className="header-actions">
        <ThemeToggle />
        <a
          className="header-link"
          href="https://github.com/0xheycat"
          target="_blank"
          rel="noreferrer"
        >
          GitHub <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
