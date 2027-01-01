import { forwardRef, useEffect, useRef, useState } from "react";
import "./Navbar.css";

function TractorLogo() {
  return (
    <svg
      className="tractor-svg"
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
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

const LoginButton = forwardRef(function LoginButton(
  { children, href, onClick, variant, className = "", tabIndex },
  forwardedRef
) {
  const Component = href ? "a" : "button";
  const componentProps = href ? { href } : { type: "button" };

  return (
    <Component
      ref={forwardedRef}
      {...componentProps}
      onClick={onClick}
      tabIndex={tabIndex}
      className={`login-button ${variant} ${className}`}
    >
      {children}
    </Component>
  );
});

export default function Navbar({
  farmerLoginHref = "/farmer-login",
  adminLoginHref = "/admin-login",
  onFarmerLogin,
  onAdminLogin,
}) {
  const shellRef = useRef(null);
  const hamburgerRef = useRef(null);
  const firstMobileLinkRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(
      () => firstMobileLinkRef.current?.focus(),
      80
    );

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        hamburgerRef.current?.focus();
      }
    };
    const handlePointerDown = (event) => {
      if (shellRef.current && !shellRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar-shell">
      <div ref={shellRef} className="navbar-shell-inner">
        <div className="navbar-bar">
          <a href="/" className="brand" aria-label="TRACTORS home">
            <span className="logo-glow" />
            <span className="logo-icon">
              <TractorLogo />
            </span>
            <span className="wordmark">TRACTORS</span>
          </a>

          <nav className="navbar-nav" aria-label="Primary navigation">
            <LoginButton
              href={onFarmerLogin ? undefined : farmerLoginHref}
              onClick={onFarmerLogin}
              variant="farmer"
            >
              Farmer Login
            </LoginButton>
            <LoginButton
              href={onAdminLogin ? undefined : adminLoginHref}
              onClick={onAdminLogin}
              variant="admin"
            >
              Admin Login
            </LoginButton>
          </nav>

          <button
            ref={hamburgerRef}
            type="button"
            className={`hamburger ${menuOpen ? "is-open" : ""}`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-login-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {menuOpen && (
          <div id="mobile-login-menu" className="mobile-menu">
            <LoginButton
              ref={firstMobileLinkRef}
              href={onFarmerLogin ? undefined : farmerLoginHref}
              onClick={(event) => {
                onFarmerLogin?.(event);
                closeMenu();
              }}
              variant="farmer mobile"
              tabIndex={0}
              className="mobile-login-button"
            >
              Farmer Login
            </LoginButton>
            <LoginButton
              href={onAdminLogin ? undefined : adminLoginHref}
              onClick={(event) => {
                onAdminLogin?.(event);
                closeMenu();
              }}
              variant="admin mobile"
              tabIndex={0}
              className="mobile-login-button"
            >
              Admin Login
            </LoginButton>
          </div>
        )}
      </div>
    </header>
  );
}
