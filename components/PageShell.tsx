import type { ReactNode } from 'react';
import Footer from './Footer';
import Navbar from './Navbar';

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="page-shell">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
