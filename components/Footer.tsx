export default function Footer() {
  return (
    <>
      <section className="support-section" id="support">
        <div className="support-card">
          <span className="support-icon" aria-hidden="true">✦</span>
          <div><span className="eyebrow">WE ARE HERE TO HELP</span><h2>Need help with your product verification?</h2><p>Contact our customer support team for assistance with product codes and QR verification.</p><div className="support-contact"><span>Phone: <b>[add support number]</b></span><span>Email: <b>[add support email]</b></span></div></div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="footer-brand"><span className="footer-mark">IOI</span><span>INDIAN ORIGINAL IMPORTER</span></div>
        <nav aria-label="Footer navigation"><a href="#verify">Product Authentication</a><a href="#support">Contact Us</a><a href="#">Privacy Policy</a><a href="#">Terms &amp; Conditions</a></nav>
        <p>© 2026 Indian Original Importer. All rights reserved.</p>
      </footer>
    </>
  );
}
