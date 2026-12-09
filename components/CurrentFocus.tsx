import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { site } from '@/data/site';
import styles from './CurrentFocus.module.css';

export default function CurrentFocus() {
  return (
    <section className={styles.focusBand} aria-labelledby="shipped-log-title">
      <div className={styles.focusBandHead}>
        <span>Shipped log</span>
        <h2 id="shipped-log-title">Recent releases</h2>
      </div>
      <div className={styles.focusList}>
        {site.shippedLog.map((entry) => (
          <Link key={entry.title} href={entry.href} className={styles.shippedCard}>
            <div className={styles.shippedTop}>
              <span>{entry.tag}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </div>
            <h3>{entry.title}</h3>
            <p>{entry.detail}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
