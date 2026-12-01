
import "./Nav.css";
import logo from "../../../assets/mnsu-logo.png";
import RouteLink from "../RouteLink";
import { useContext, useState } from "react";
import { AuthContext } from "../../../state/context/authContext";
import { Link, useLocation } from "wouter";

const Nav = () => {
  const { currentUser } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  const links = [
    { text: "Home", href: "/Home" },
    { text: "About", href: "/About" },
    { text: "Messages", href: "/Send-Message" },
  ];

  return (
    <header className="rb-navbar">
      <nav className="rb-nav-inner" aria-label="Main navigation">
        <Link href="/Home" className="rb-brand">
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
              (location === "/" && link.href === "/Home");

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
            {!!currentUser ? (
              <>
                <Link
                  href="/Create-Account"
                  className="rb-nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  Create Account
                </Link>
                <Link
                  href="/Login"
                  className="rb-sign-in"
                  onClick={() => setMenuOpen(false)}
                >
                  Sign In
                  <span aria-hidden="true">→</span>
                </Link>
              </>
            ) : (
              <RouteLink text="Logout" navigateTo="/Home" />
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Nav;
