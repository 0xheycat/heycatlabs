export default function Footer() {
  return (
    <footer className="site-footer">
      <div><span className="footer-prompt">$</span> echo "built and verified"</div>
      <span>© {new Date().getFullYear()} 0xheycat</span>
    </footer>
  );
}
