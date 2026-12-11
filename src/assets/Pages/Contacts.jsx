import React from "react";
import "./Css/style.css";
import Swiper from "swiper";
import { Autoplay, Navigation } from "swiper/modules";
import { Link } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Contacts() {
  return (
    <>
      <Navbar />
      <div className="body-heading contacts-heading">
        {/*<div className="circle1"></div>
        <div className="circle2"></div>*/}
        <div className="container">
          <h4
            className="tagline"
            data-aos="zoom-in"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            CONTACTS
          </h4>
          <h1 data-aos="zoom-in" data-aos-delay="300" data-aos-duration="2000">
            Contact Us for Comments
            <br /> and Consultations
          </h1>
        </div>
      </div>
      <div className="body">
        <div className="container">
          <div className="contacts-body">
            <div className="row row-cols-1 row-cols-md-2 c-body row-cols-lg-3 g-4">
              <div className="col">
                <div
                  className="contacts-card"
                  data-aos="zoom-in"
                  data-aos-delay="400"
                  data-aos-duration="1500"
                >
                  <div className="row">
                    <div className="col-md-3">
                      <div className="contacts-icon">
                        <i className="bi bi-telephone"></i>
                      </div>
                    </div>
                    <div className="col-md-9">
                      <div className="contacts-details">
                        <h6>PHONE NUMBER</h6>
                        <Link
                          to="tel:+255712345678"
                          className="contacts-link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <h5>+255 712 345 678</h5>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col">
                <div
                  className="contacts-card"
                  data-aos="zoom-in"
                  data-aos-delay="500"
                  data-aos-duration="2000"
                >
                  <div className="row">
                    <div className="col-md-3">
                      <div className="contacts-icon">
                        <i className="bi bi-envelope"></i>
                      </div>
                    </div>
                    <div className="col-md-9">
                      <div className="contacts-details">
                        <h6>EMAIL ADDRESS</h6>
                        <Link
                          to="mailto:info@jeevandrilling.com"
                          className="contacts-link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <h5>info@jeevandrilling.com</h5>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col">
                <div
                  className="contacts-card"
                  data-aos="zoom-in"
                  data-aos-delay="600"
                  data-aos-duration="2500"
                >
                  <div className="row">
                    <div className="col-md-3">
                      <div className="contacts-icon">
                        <i className="bi bi-instagram"></i>
                      </div>
                    </div>
                    <div className="col-md-9">
                      <div className="contacts-details">
                        <h6>INSTAGRAM</h6>
                        <Link
                          to="https://www.instagram.com/jeevandrilling/"
                          className="contacts-link"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <h5>jeevandrilling</h5>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="row row-cols-1 row-cols-md-1 row-cols-lg-2 g-4">
              <div className="col">
                <div
                  className="contacts-card form-card"
                  data-aos="zoom-in"
                  data-aos-delay="300"
                  data-aos-duration="2000"
                >
                  <div className="form">
                    <form action="">
                      <div className="form-input">
                        <h4 className="tagline">SEND US A MESSAGE</h4>
                        <p>
                          Send us your message and we will get back to you
                          shortly. <br />
                          Fields marked <sup>*</sup> are required.
                        </p>
                      </div>
                      <div className="form-input">
                        <label htmlFor="name">
                          Your name<sup>*</sup>
                        </label>
                        <br />
                        <input
                          type="text"
                          name="name"
                          placeholder="e.g John Doe"
                          required
                        />
                      </div>
                      <div className="form-input form-input2 row row-cols-1 row-cols-md-2 ">
                        <div className="col">
                          <label htmlFor="email">
                            Email address<sup>*</sup>
                          </label>
                          <br />
                          <input
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            required
                          />
                        </div>
                        <div className="col">
                          <label htmlFor="name">
                            Phone no.<sup>*</sup>
                          </label>
                          <br />
                          <input
                            type="text"
                            name="phone"
                            placeholder="+255X XXX XXX"
                            required
                          />
                        </div>
                      </div>
                      <div className="form-input">
                        <label htmlFor="subject">Subject</label>
                        <br />
                        <input
                          type="text"
                          name="subject"
                          placeholder="e.g Water Drilling"
                        />
                      </div>
                      <div className="form-input">
                        <label htmlFor="message">
                          Your message<sup>*</sup>
                        </label>
                        <br />
                        <textarea
                          name="message"
                          placeholder="Your message..."
                          required
                        ></textarea>
                      </div>
                      <div className="form-input">
                        <button type="submit">
                          <i className="bi bi-send"></i>Send Message
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
              <div className="col">
                <div
                  className="google-maps"
                  data-aos="zoom-in"
                  data-aos-delay="400"
                  data-aos-duration="2500"
                >
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.6266652992267!2d35.79086387440954!3d-6.180698160560338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x184de5ffeddcdfc7%3A0x2554a8ae8f0310b1!2sJeevan%20drilling%20company%20ltd!5e0!3m2!1sen!2stz!4v1795349008141!5m2!1sen!2stz"
                    allowfullscreen=""
                    loading="lazy"
                    referrerpolicy="strict-origin-when-cross-origin"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
export default Contacts;
