import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './ReadMoreSwapLink.module.css';

type ReadMoreSwapLinkProps = {
  href: string;
  label?: string;
  className?: string;
};

export function ReadMoreSwapLink({
  href,
  label = 'Details',
  className,
}: ReadMoreSwapLinkProps) {
  return (
    <Link
      href={href}
      className={`${styles.readMoreSwap}${className ? ` ${className}` : ''}`}
    >
      <ArrowRight
        className={`${styles.readMoreArrow} ${styles.readMoreArrowLeft}`}
        size={14}
        aria-hidden="true"
      />
      <span>{label}</span>
      <ArrowRight
        className={`${styles.readMoreArrow} ${styles.readMoreArrowRight}`}
        size={14}
        aria-hidden="true"
      />
    </Link>
  );
}
