import { ArrowRight } from 'lucide-react';
import styles from './PreviewBrowserLink.module.css';

type PreviewBrowserLinkProps = {
  href: string;
  label: string;
  ariaLabel: string;
  className?: string;
};

export function PreviewBrowserLink({
  href,
  label,
  ariaLabel,
  className,
}: PreviewBrowserLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={ariaLabel}
      className={`${styles.previewLink}${className ? ` ${className}` : ''}`}
    >
      <span>{label}</span>
      <span className={styles.previewIcon} aria-hidden="true">
        <ArrowRight
          className={`${styles.previewArrow} ${styles.previewArrowCurrent}`}
          size={13}
          strokeWidth={2.3}
        />
        <ArrowRight
          className={`${styles.previewArrow} ${styles.previewArrowIncoming}`}
          size={13}
          strokeWidth={2.3}
        />
      </span>
    </a>
  );
}
