import { useState, useEffect, useRef } from "react";
import "./Css/style.css";
import { NavLink, Link } from "react-router";
import Collapse from "bootstrap/js/dist/collapse";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const collapseRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeNavbar = () => {
    if (collapseRef.current?.classList.contains("show")) {
      const bsCollapse =
        Collapse.getInstance(collapseRef.current) ||
        new Collapse(collapseRef.current, { toggle: false });

      bsCollapse.hide();
    }
  };

  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav
      className={`navbar navbar-expand-lg bg-body-primary ${scrolled ? "scrolled-nav" : ""}`}
    >
      <div className="container">
        <Link
          to="/"
          className="navbar-brand"
          onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
        >
          Jeevan Drilling
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <i className="bi bi-list"></i>
        </button>

        <div
          className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
          id="navbarNavAltMarkup"
          ref={collapseRef}
        >
          <div className="navbar-nav ms-auto">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
            >
              About
            </NavLink>

            <NavLink
              to="/services"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
            >
              Services
            </NavLink>

            <NavLink
              to="/contacts"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
            >
              Contacts
            </NavLink>
          </div>

          <div className="navbar-nav ms-auto">
            <Link
              to="/contacts"
              className="h-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
            >
              Hire Us
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
