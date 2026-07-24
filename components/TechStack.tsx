import { site } from '@/data/site';
import styles from './TechStack.module.css';

export default function TechStack() {
  const items = [...site.stack, ...site.stack];

  return (
    <div className={styles.stackRail} aria-label="Technology stack">
      <div className={styles.stackTrack}>
        {items.map((item, index) => (
          <span key={`${item}-${index}`}>
            {item}<i aria-hidden="true">·</i>
          </span>
        ))}
      </div>
    </div>
  );
}
