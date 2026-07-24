import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>Projects and public work by 0xheycat.</span>
      <span>© {new Date().getFullYear()} 0xheycat</span>
    </footer>
  );
}
