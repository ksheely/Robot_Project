import "./Nav.css";
import logo from "../../../assets/mnsu-logo.png";
import { useAtomValue, useSetAtom } from "jotai";
import { isUserLoggedInAtom } from "../../../data/atoms/isUserLoggedIn";
import { currentUserAtom } from "../../../data/atoms/currentUserAtom";
import { useState } from "react";
import { Link, useLocation } from "wouter";

const Nav = () => {
  const isLoggedIn = useAtomValue(isUserLoggedInAtom);
  const setCurrentUser = useSetAtom(currentUserAtom);
  const setIsUserLoggedIn = useSetAtom(isUserLoggedInAtom);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location, navigate] = useLocation();

  const handleLogout = () => {
    setCurrentUser(null);
    setIsUserLoggedIn(false);
    setMenuOpen(false);
    navigate("/");
  };

  const links = [
    { text: "Home", href: "/" },
    { text: "About", href: "/about" },
    { text: "Current Jobs", href: "/currrent-jobs" },
    ...(isLoggedIn
      ? [{ text: "Send Message", href: "/send-message" }]
      : []),
  ];

  return (
    <header className="rb-navbar">
      <nav className="rb-nav-inner" aria-label="Main navigation">

        <Link href="/" className="rb-brand">
          <img src={logo} alt="MNSU logo" />
          <span className="rb-brand-divider" />
          <div>
            <span className="rb-brand-name">Robobite</span>
            <span className="rb-brand-subtitle">
              Campus Messaging
            </span>
          </div>
        </Link>

        <button
          type="button"
          className="rb-menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="rb-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <div
          id="rb-navigation"
          className={`rb-nav-links ${menuOpen ? "is-open" : ""}`}
        >
          {links.map((link) => {
            const active =
              location.toLowerCase() === link.href.toLowerCase() ||
              (location.toLowerCase() === "/home" && link.href === "/");

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rb-nav-link ${active ? "is-active" : ""}`}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.text}
              </Link>
            );
          })}

          <div className="rb-nav-auth">
            {isLoggedIn ? (
              <button
                type="button"
                className="rb-sign-in"
                onClick={handleLogout}
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  href="/create-account"
                  className="rb-nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  Create Account
                </Link>

                <Link
                  href="/login"
                  className="rb-sign-in"
                  onClick={() => setMenuOpen(false)}
                >
                  Sign In
                  <span aria-hidden="true">→</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Nav;
