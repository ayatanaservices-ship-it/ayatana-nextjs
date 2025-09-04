export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>© {new Date().getFullYear()} Ayatana Wellness — Discreet Events & Services</div>
        <div className="foot-links">
          <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/faq">FAQ</a>
        </div>
      </div>
    </footer>
  )
}
