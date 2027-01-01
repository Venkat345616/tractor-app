import { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import EyeIcon from "./EyeIcon";
import "./farmer-login.css";

export default function FarmerLogin() {
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage("");
    const digits = mobile.replace(/\D/g, "");
    if (digits.length !== 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    if (!password) {
      setError("Enter your password.");
      return;
    }
    setError("");
    setMessage("Login details are valid. Authentication service connection is required.");
  };

  return (
    <>
      <main className="farmer-login-page">
        <Navbar />
        <section className="login-visual" aria-label="TRACTORS farmer platform">
          <div className="login-visual-overlay" />
          <div className="login-visual-content">
            <span>FARMER ACCESS</span>
            <h1>GROW SMARTER.<br />MOVE FORWARD.</h1>
            <p>Trusted tractor solutions and digital support for modern farming.</p>
          </div>
        </section>

        <section className="login-panel" aria-labelledby="farmer-login-title">
          <div className="login-card">
            <a href="/" className="login-back-link">
              ← Back to home
            </a>
            <div className="login-heading">
              <span>WELCOME BACK</span>
              <h2 id="farmer-login-title">Farmer Login</h2>
              <p>Enter your mobile number and password to continue.</p>
            </div>

            <form className="login-form" onSubmit={handleSubmit} noValidate>
              <label htmlFor="farmer-mobile">Mobile Number</label>
              <div className="input-wrap">
                <span className="input-prefix">+91</span>
                <input
                  id="farmer-mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder="9876543210"
                  value={mobile}
                  onChange={(event) => setMobile(event.target.value)}
                  pattern="[0-9]{10}"
                  maxLength={10}
                  aria-describedby={error ? "login-error" : undefined}
                />
              </div>

              <label htmlFor="farmer-password">Password</label>
              <div className="input-wrap password-wrap">
                <input
                  id="farmer-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  aria-describedby={error ? "login-error" : undefined}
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

              {error && (
                <p id="login-error" className="login-error" role="alert">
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
