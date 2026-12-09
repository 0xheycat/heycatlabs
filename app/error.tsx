'use client';

import Link from 'next/link';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import PageShell from '@/components/PageShell';
import styles from './status-page.module.css';

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <PageShell>
      <section className={styles.statusShell} aria-labelledby="error-page-title">
        <p className={styles.statusCode}>Runtime error</p>
        <h1 id="error-page-title">Something went wrong loading this view.</h1>
        <p>
          An unexpected error interrupted this page. You can retry the request or return to the
          main index.
        </p>
        <div className={styles.statusActions}>
          <button className="button button-primary" type="button" onClick={() => reset()}>
            <RotateCcw size={15} aria-hidden="true" /> Try again
          </button>
          <Link className="button button-secondary" href="/">
            <ArrowLeft size={15} aria-hidden="true" /> Back to home
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
