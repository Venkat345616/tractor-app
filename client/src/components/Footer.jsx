import "./footer.css";

function TractorMark() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M8 38h26v7H8zM27 27h16l7 11H27z" fill="currentColor" />
      <path d="M31 17h12v10H31zM35 12h5v5h-5z" fill="currentColor" />
      <path d="M42 24h8l6 10h-9z" fill="currentColor" />
      <circle cx="18" cy="48" r="11" fill="currentColor" />
      <circle cx="18" cy="48" r="5" fill="#0B1F13" />
      <circle cx="49" cy="49" r="7" fill="currentColor" />
      <circle cx="49" cy="49" r="3" fill="#0B1F13" />
      <path d="M15 30h11v5H15zM8 34h7v5H8z" fill="currentColor" />
    </svg>
  );
}

function SocialIcon({ type }) {
  if (type === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v5h4v-5h3l1-4h-4V9c0-.7.3-1 1-1Z" />
      </svg>
    );
  }
  if (type === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="17.2" cy="6.8" r=".8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 9v10M5 5v.2M10 19v-6c0-2.2 1.2-3.5 3.2-3.5 2.1 0 3.3 1.4 3.3 3.8V19M10 9.8V19" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <a href="/" className="footer-logo" aria-label="TRACTORS home">
            <span className="footer-mark">
              <TractorMark />
            </span>
            <span>TRACTORS</span>
          </a>
          <p>
            The modern platform connecting farmers with trusted tractor solutions,
            smart tools and reliable support.
          </p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">
              <SocialIcon type="facebook" />
            </a>
            <a href="#" aria-label="Instagram">
              <SocialIcon type="instagram" />
            </a>
            <a href="#" aria-label="LinkedIn">
              <SocialIcon type="linkedin" />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h2>PLATFORM</h2>
          <a href="/tractors">Tractors</a>
          <a href="/farmer-login">Farmer Login</a>
          <a href="/admin-login">Admin Login</a>
        </div>

        <div className="footer-column">
          <h2>ACCESS</h2>
          <a href="/farmer-login">Farmer Login</a>
          <a href="/admin-login">Admin Login</a>
          <a href="/farmer-login">Our Support</a>
        </div>

        <div className="footer-column footer-contact">
          <h2>CONTACT</h2>
          <a href="mailto:support@tractors.app">support@tractors.app</a>
          <a href="tel:+910000000000">+91 00000 00000</a>
          <span>Your address</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2027 TRACTORS. ALL RIGHTS RESERVED.</span>
      </div>
    </footer>
  );
}
