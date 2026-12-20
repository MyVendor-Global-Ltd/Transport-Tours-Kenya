export default function SiteFooter() {
  return (
    <footer className="site-footer section-pad">
      <div className="footer-top">
        <div className="footer-brand">
          <a href="/" className="wordmark" aria-label="Transport & Tours Kenya home">
            <span className="wordmark-mark">TTK<span /></span>
            <span className="wordmark-copy">Transport<br />&amp; tours kenya</span>
          </a>
          <p>Private transport<br />and tours in Kenya.</p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <div>
            <span className="footer-label">Explore</span>
            <a href="/#destinations">Nairobi</a>
            <a href="/#destinations">Maasai Mara</a>
            <a href="/#destinations">Diani Coast</a>
            <a href="/day-excursions">Day excursions</a>
            <a href="/signature-safaris">Signature safaris</a>
            <a href="/kenya-travel-guide">Kenya travel guide</a>
          </div>
          <div>
            <span className="footer-label">Information</span>
            <a href="/kenya-travel-guide#guide-faq">FAQs</a>
            <a href="mailto:hello@transporttourskenya.com?subject=Cancellation%20policy">Cancellation policy</a>
            <a href="mailto:hello@transporttourskenya.com?subject=Privacy%20and%20terms">Privacy &amp; terms</a>
          </div>
          <div>
            <span className="footer-label">Contact</span>
            <a href="mailto:hello@transporttourskenya.com">hello@transporttourskenya.com</a>
            <span>Nairobi, Kenya</span>
          </div>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Transport &amp; Tours Kenya</span>
        <span>Private transport &amp; tours in Kenya</span>
        <a href="mailto:hello@transporttourskenya.com">Get in touch <span aria-hidden="true">↗</span></a>
      </div>
    </footer>
  );
}
