import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { forwardRef, useEffect, useRef, useState } from "react";
import useMouseTilt from "../hooks/useMouseTilt";
import useScrolled from "../hooks/useScrolled";
import "./Navbar.css";

const easeOutExpo = [0.16, 1, 0.3, 1];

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
      <g className="rear-wheel">
        <circle cx="18" cy="48" r="11" fill="currentColor" />
        <circle cx="18" cy="48" r="5" fill="#0B1F13" />
      </g>
      <circle cx="49" cy="49" r="7" fill="currentColor" />
      <circle cx="49" cy="49" r="3" fill="#0B1F13" />
      <path d="M15 30h11v5H15zM8 34h7v5H8z" fill="currentColor" />
    </svg>
  );
}

const MagneticButton = forwardRef(function MagneticButton({
  children,
  href,
  onClick,
  variant,
  className = "",
  tabIndex,
}, forwardedRef) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 22, mass: 0.45 });
  const springY = useSpring(y, { stiffness: 260, damping: 22, mass: 0.45 });
  const springRX = useSpring(rotateX, { stiffness: 220, damping: 18 });
  const springRY = useSpring(rotateY, { stiffness: 220, damping: 18 });
  const [magneticDisabled, setMagneticDisabled] = useState(false);
  const setRef = (node) => {
    ref.current = node;
    if (typeof forwardedRef === "function") forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };
  const Component = href ? motion.a : motion.button;
  const componentProps = href ? { href } : { type: "button" };

  useEffect(() => {
    const query = window.matchMedia("(pointer: coarse)");
    const update = () => setMagneticDisabled(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  const handleMove = (event) => {
    if (magneticDisabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const localX = event.clientX - rect.left - rect.width / 2;
    const localY = event.clientY - rect.top - rect.height / 2;
    x.set(localX * 0.12);
    y.set(localY * 0.12);
    rotateY.set((localX / (rect.width / 2)) * 8);
    rotateX.set(-(localY / (rect.height / 2)) * 8);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <Component
      ref={setRef}
      {...componentProps}
      onClick={onClick}
      tabIndex={tabIndex}
      className={`login-button ${variant} ${className}`}
      style={{
        x: springX,
        y: springY,
        rotateX: springRX,
        rotateY: springRY,
        transformPerspective: 700,
        translateZ: 6,
      }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileTap={magneticDisabled ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.18 }}
    >
      <span className="button-shine" />
      <span className="button-label">{children}</span>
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
  const reducedMotion = useReducedMotion();
  const [touchDevice] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(pointer: coarse)").matches
      : false
  );
  const scrolled = useScrolled(40);
  const {
    ref: tiltRef,
    rotateX,
    rotateY,
    specularX,
    specularY,
  } = useMouseTilt();

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => firstMobileLinkRef.current?.focus(), 80);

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
    <motion.div
      className="navbar-shell"
      initial={
        reducedMotion
          ? { opacity: 0 }
          : touchDevice
            ? { opacity: 0, y: -20 }
            : { opacity: 0, y: -40, rotateX: -35, filter: "blur(12px)" }
      }
      animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.9, ease: easeOutExpo }}
      style={{ transformPerspective: 1200 }}
    >
      <div ref={shellRef} className="navbar-shell-inner">
        <motion.div
          ref={tiltRef}
          className={`navbar-bar ${scrolled ? "is-scrolled" : ""}`}
          style={{
            rotateX,
            rotateY,
            "--specular-x": specularX,
            "--specular-y": specularY,
            transformPerspective: 1200,
          }}
        >
          <div className="navbar-specular" />
          <motion.a
            href="/"
            className="brand"
            aria-label="TRACTORS home"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.45, ease: easeOutExpo }}
          >
            <motion.span
              className="logo-glow"
              animate={
                reducedMotion
                  ? undefined
                  : { opacity: [0.28, 0.55, 0.28], scale: [0.9, 1.08, 0.9] }
              }
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.span
              className="logo-motion"
              animate={reducedMotion ? undefined : { rotateY: [0, 4, -4, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="logo-icon">
                <TractorLogo />
              </span>
            </motion.span>
            <span className="wordmark">TRACTORS</span>
          </motion.a>

          <motion.nav
            className="navbar-nav"
            aria-label="Primary navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.51, duration: 0.45, ease: easeOutExpo }}
          >
            <MagneticButton
              href={onFarmerLogin ? undefined : farmerLoginHref}
              onClick={onFarmerLogin}
              variant="farmer"
            >
              Farmer Login
            </MagneticButton>
            <MagneticButton
              href={onAdminLogin ? undefined : adminLoginHref}
              onClick={onAdminLogin}
              variant="admin"
            >
              Admin Login
            </MagneticButton>
          </motion.nav>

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
        </motion.div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-login-menu"
              className="mobile-menu"
              initial={{ opacity: 0, rotateX: -90, y: -8 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, rotateX: -70, y: -6 }}
              transition={{ duration: 0.38, ease: easeOutExpo }}
              style={{ transformPerspective: 900, transformOrigin: "top center" }}
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.28 }}
              >
                <MagneticButton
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
                </MagneticButton>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.28 }}
              >
                <MagneticButton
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
                </MagneticButton>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
