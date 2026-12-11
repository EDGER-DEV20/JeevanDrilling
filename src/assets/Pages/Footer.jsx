import React from "react";
import "./Css/style.css";
import Swiper from "swiper";
import { Autoplay, Navigation } from "swiper/modules";
import { Link } from "react-router";

function Footer() {
  return (
    <>
      <div className="footer">
        <div className="container">
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
            <div className="col">
              <h4>Jeevan Drilling</h4>
              <p>
                We are a leading drilling company in Tanzania, providing
                high-quality services to our clients.
              </p>
            </div>
            <div className="col">
              <h4>Quick Links</h4>
              <ul>
                <li>
                  <Link
                    to="/"
                    className="footer-link"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "instant" })
                    }
                  >
                    <i class="bi bi-dash"></i>Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="footer-link"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "instant" })
                    }
                  >
                    <i class="bi bi-dash"></i>About
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    className="footer-link"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "instant" })
                    }
                  >
                    <i class="bi bi-dash"></i>Services
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contacts"
                    className="footer-link"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "instant" })
                    }
                  >
                    <i class="bi bi-dash"></i>Contacts
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col">
              <h4>Our Services</h4>
              <ul>
                <li>
                  <Link
                    to="/services"
                    className="footer-link"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "instant" })
                    }
                  >
                    <i class="bi bi-dash"></i>Ground Water Detection
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    className="footer-link"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "instant" })
                    }
                  >
                    <i class="bi bi-dash"></i>Water Drilling
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col">
              <h4>Contact Us</h4>
              <p>
                <i className="bi bi-envelope"></i>info@jeevandrilling.com
              </p>
              <p>
                <i className="bi bi-telephone"></i>+255 712 345 678
              </p>
              <p>
                <i className="bi bi-instagram"></i>jeevandrilling
              </p>
              <p>
                <i className="bi bi-geo-alt"></i>Kisasa, Dodoma, Tanzania
              </p>
            </div>
          </div>

          <div className="footer-end">
            <h1>JEEVAN DRILLING</h1>
            <p>
              &copy; {new Date().getFullYear()} Jeevan Drilling. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
