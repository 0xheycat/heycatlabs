import type { ReactNode } from 'react';
import Footer from './Footer';
import Navbar from './Navbar';
import styles from './PageShell.module.css';

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.pageShell}>
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <div className={styles.progressLine} aria-hidden="true" />
      <Navbar />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
    </div>
  );
}
