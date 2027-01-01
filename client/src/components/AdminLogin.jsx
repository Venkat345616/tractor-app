import { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import EyeIcon from "./EyeIcon";
import "./farmer-login.css";
import "./admin-login.css";

function AuthenticatorIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.5 4.5 5.8v5.3c0 4.7 3 8.8 7.5 10.4 4.5-1.6 7.5-5.7 7.5-10.4V5.8L12 2.5Z" />
      <path d="M8.5 12h1M11.5 12h1M14.5 12h1" />
    </svg>
  );
}

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("");
    if (!email.includes("@")) {
      setError("Enter a valid admin email address.");
      return;
    }
    if (!password) {
      setError("Enter your password.");
      return;
    }
    if (!/^\d{6}$/.test(code)) {
      setError("Enter the 6-digit Google Authenticator code.");
      return;
    }
    setError("");
    setMessage("Admin details are valid. Authentication service connection is required.");
  };

  return (
    <>
      <main className="farmer-login-page admin-login-page">
        <Navbar />
        <section className="login-visual" aria-label="TRACTORS admin platform">
          <div className="login-visual-overlay" />
          <div className="login-visual-content admin-visual-content">
            <span>ADMIN CONTROL</span>
            <h1>MANAGE SMARTER.<br />LEAD FORWARD.</h1>
            <p>Secure platform access for tractor operations and farmer support.</p>
          </div>
        </section>

        <section className="login-panel" aria-labelledby="admin-login-title">
          <div className="login-card admin-card">
            <a href="/" className="login-back-link">
              ← Back to home
            </a>
            <div className="login-heading">
              <span>SECURE ADMIN ACCESS</span>
              <h2 id="admin-login-title">Admin Login</h2>
              <p>Use your admin email, password and Google Authenticator code.</p>
            </div>

            <form className="login-form" onSubmit={handleSubmit} noValidate>
              <label htmlFor="admin-email">Admin Email</label>
              <div className="input-wrap">
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  placeholder="admin@tractors.app"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-describedby={error ? "admin-login-error" : undefined}
                />
              </div>

              <label htmlFor="admin-password">Password</label>
              <div className="input-wrap password-wrap">
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  aria-describedby={error ? "admin-login-error" : undefined}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <EyeIcon hidden={showPassword} />
                </button>
              </div>

              <div className="authenticator-label">
                <span className="authenticator-icon">
                  <AuthenticatorIcon />
                </span>
                <label htmlFor="admin-auth-code">Google Authenticator Code</label>
              </div>
              <div className="input-wrap auth-code-wrap">
                <input
                  id="admin-auth-code"
                  name="authenticator"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  placeholder="6-digit code"
                  value={code}
                  onChange={(event) =>
                    setCode(event.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  pattern="[0-9]{6}"
                  maxLength={6}
                  aria-describedby={error ? "admin-login-error" : undefined}
                />
              </div>

              {error && (
                <p id="admin-login-error" className="login-error" role="alert">
                  {error}
                </p>
              )}
              {message && (
                <p className="login-message" role="status">
                  {message}
                </p>
              )}

              <button type="submit" className="login-submit">
                Login
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
