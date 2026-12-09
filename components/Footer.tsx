import { site } from '@/data/site';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>Projects and public work by 0xheycat.</span>
      <div className={styles.footerLinks}>
        <a href={site.contact.sponsorUrl} target="_blank" rel="noreferrer">
          Sponsor
        </a>
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        <a href="/llms.txt">/llms.txt</a>
        <span>© {new Date().getFullYear()} 0xheycat</span>
      </div>
    </footer>
  );
}
