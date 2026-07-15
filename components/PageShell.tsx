import type { ReactNode } from 'react';
import Footer from './Footer';
import Navbar from './Navbar';

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="page-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="progress-line" aria-hidden="true" />
      <Navbar />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
    </div>
  );
}
