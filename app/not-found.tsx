import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import PageShell from '@/components/PageShell';
import styles from './status-page.module.css';

export default function NotFound() {
  return (
    <PageShell>
      <section className={styles.statusShell} aria-labelledby="not-found-title">
        <p className={styles.statusCode}>404 · Route not found</p>
        <h1 id="not-found-title">This page doesn&apos;t exist.</h1>
        <p>
          The link may be outdated or the route may have moved. Head back to the main index or
          browse the current projects.
        </p>
        <div className={styles.statusActions}>
          <Link className="button button-primary" href="/">
            <ArrowLeft size={15} aria-hidden="true" /> Back to home
          </Link>
          <Link className="button button-secondary" href="/#systems">
            <Compass size={15} aria-hidden="true" /> View work
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
