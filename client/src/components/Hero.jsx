import Navbar from "./Navbar";
import "./hero.css";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Navbar />
      <div className="hero-overlay" />
      <div className="hero-content">
        <div className="hero-eyebrow">
          <span />
          AGRICULTURAL TECHNOLOGY PLATFORM
        </div>
        <h1 id="hero-title" className="hero-title">
          POWERING THE
          <br />
          FUTURE OF FARMING
        </h1>
        <p className="hero-copy">
          Discover smarter agricultural solutions, powerful tractors, and a better way
          to connect farmers with modern farming technology.
        </p>
        <div className="hero-buttons">
          <a className="hero-button hero-button-farmer" href="/farmer-login">
            Farmer Login
          </a>
        </div>
      </div>
      <div className="scroll-cue" aria-hidden="true">
        <span>SCROLL</span>
        <i />
      </div>
    </section>
  );
}
