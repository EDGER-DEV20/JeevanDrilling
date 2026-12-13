import { useState, useEffect, useRef } from "react";
import "./Css/style.css";
import { NavLink, Link } from "react-router";
import Collapse from "bootstrap/js/dist/collapse";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const collapseRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const navbar = collapseRef.current;

    // Handle navbar scroll
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    // Handle navbar open and close
    const handleShow = () => setIsOpen(true);
    const handleHide = () => setIsOpen(false);

    window.addEventListener("scroll", handleScroll);

    navbar.addEventListener("show.bs.collapse", handleShow);
    navbar.addEventListener("hide.bs.collapse", handleHide);

    return () => {
      window.removeEventListener("scroll", handleScroll);

      navbar.removeEventListener("show.bs.collapse", handleShow);
      navbar.removeEventListener("hide.bs.collapse", handleHide);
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
          aria-controls="navbarNavAltMarkup"
          aria-expanded={
            collapseRef.current?.classList.contains("show") || false
          }
          aria-label="Toggle navigation"
          onClick={() => {
            const bsCollapse = Collapse.getOrCreateInstance(
              collapseRef.current,
              {
                toggle: false,
              },
            );

            bsCollapse.toggle();
          }}
        >
          <i className={`bi ${isOpen ? "bi-x-lg" : "bi-list"}`}></i>
        </button>

        <div
          className="collapse navbar-collapse"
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
