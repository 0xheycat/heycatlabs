import { ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="0xheycat home">
        <span className="wordmark-mark">0x</span>heycat
      </a>
      <nav className="site-nav" aria-label="Primary navigation">
        <a href="#work">Work</a>
        <a href="#capabilities">Focus</a>
        <a href="#about">About</a>
      </nav>
      <div className="header-actions">
        <ThemeToggle />
        <a className="header-github" href="https://github.com/0xheycat" target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
