import type { ReactNode } from 'react';
import Footer from './Footer';
import Navbar from './Navbar';

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="page-shell">
      <div className="progress-line" aria-hidden="true" />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
