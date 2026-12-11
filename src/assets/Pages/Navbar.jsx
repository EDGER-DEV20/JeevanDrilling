import { useState, useEffect, useRef } from "react";
import "./Css/style.css";
import Swiper from "swiper";
import { Autoplay, Navigation } from "swiper/modules";
import { NavLink } from "react-router";
import { Link } from "react-router";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = () => {
    if (window.scrollY > 50) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const collapseRef = useRef(null);

  const closeNavbar = () => {
    if (collapseRef.current.classList.contains("show")) {
      const bsCollapse =
        Collapse.getInstance(collapseRef.current) ||
        new Collapse(collapseRef.current, { toggle: false });

      bsCollapse.hide();
    }
  };

  return (
    <>
      <nav
        className={`navbar navbar-expand-lg bg-body-primary ${scrolled ? "scrolled-nav" : "navbar"}`}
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
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <i className="bi bi-list"></i>
          </button>
          <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div class="navbar-nav ms-auto">
              <NavLink
                to="/"
                className={`nav-link ${({ isActive }) => (isActive ? "active" : "")}`}
                onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                className={`nav-link ${({ isActive }) => (isActive ? "active" : "")}`}
                onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
              >
                About
              </NavLink>
              <NavLink
                to="/services"
                className={`nav-link ${({ isActive }) => (isActive ? "active" : "")}`}
                onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
              >
                Services
              </NavLink>
              <NavLink
                to="/contacts"
                className={`nav-link ${({ isActive }) => (isActive ? "active" : "")}`}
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
    </>
  );
}

export default Navbar;
