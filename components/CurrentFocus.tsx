import { site } from '@/data/site';
import styles from './CurrentFocus.module.css';

export default function CurrentFocus() {
  return (
    <section className={styles.focusBand} aria-labelledby="current-focus-title">
      <div className={styles.focusBandHead}>
        <span>Current focus</span>
        <h2 id="current-focus-title">Work in progress</h2>
      </div>
      <div className={styles.focusList}>
        {site.currentFocus.map((focus, index) => (
          <article key={focus}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <p>{focus}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
