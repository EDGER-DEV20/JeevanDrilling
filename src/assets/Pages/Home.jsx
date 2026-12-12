import React from "react";
import "./Css/style.css";
import Swiper from "swiper";
import { Autoplay, Navigation } from "swiper/modules";
import { Link } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";

/*// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

const swiper = new Swiper(".swiper", {
  modules: [Autoplay, Navigation],
  spaceBetween: 30,
  centeredSlides: true,
  slidesPerView: 3,
  loop: true,
  // Enable auto slide
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  // Enable navigation pointing to top elements
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});*/
function Home() {
  return (
    <>
      <Navbar />

      <div className="hero">
        <div className="container">
          <h1 data-aos="zoom-in" data-aos-delay="200" data-aos-duration="1000">
            Your Trusted Water
            <br /> Drilling Company
          </h1>
          <h4 data-aos="zoom-in" data-aos-delay="300" data-aos-duration="1500">
            We are a team of experienced professionals dedicated to provide
            <br /> high-quality water detection and drilling services.
          </h4>

          <div
            className="hero-btns"
            data-aos="zoom-in"
            data-aos-delay="400"
            data-aos-duration="2000"
          >
            <Link
              to="/contacts"
              className="h-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
            >
              Hire Us
            </Link>
            <Link
              to="/about"
              className="h-btn sec"
              onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
            >
              Learn More
            </Link>
          </div>

          {/*<div className="hero-summary">
            <div className="row">
              <div className="col">
                <h2>25+</h2>
                <h6>Projects Done</h6>
              </div>
              <div className="col">
                <h2>02</h2>
                <h6>Services</h6>
              </div>
              <div className="col">
                <h2>10+</h2>
                <h6>Years of Experience</h6>
              </div>
            </div>
          </div>*/}
        </div>
      </div>

      <div className="story">
        <div className="container">
          <div className="row row-cols-1 row-cols-md-2 g-4">
            <div className="col-md-6">
              <h2
                data-aos="zoom-in"
                data-aos-delay="200"
                data-aos-duration="1000"
              >
                Jeevan Drilling, a Water Detection <br />
                and Drilling Company
              </h2>
            </div>
            <div className="col-md-6">
              <p
                data-aos="zoom-in"
                data-aos-delay="300"
                data-aos-duration="1500"
              >
                Jeevan Drilling is a leading water detection and drilling
                company based in Dodoma Tanzania with over 10 years of
                experience in the industry. We specialize in providing
                high-quality water detection and drilling services to clients
                across Dodoma and surrounding regions. Our team of experienced
                professionals is dedicated to delivering reliable solutions that
                meet the unique needs of each client.
              </p>
              <Link
                to="/about"
                className="story-link"
                onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
                data-aos="fade-right"
                data-aos-delay="400"
                data-aos-duration="2000"
              >
                Read More <i class="bi bi-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="services">
        <div className="container">
          <p
            className="tagline"
            data-aos="zoom-in"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            OUR SERVICES
          </p>
          <h1 data-aos="zoom-in" data-aos-delay="300" data-aos-duration="1500">
            What We Proudly Do
          </h1>
          {/*<hr className="underline" />*/}
          <div className="row row-cols-1 row-cols-md-2 g-4 services-row">
            <div className="col-md-6">
              <div
                className="card"
                data-aos="zoom-in"
                data-aos-delay="400"
                data-aos-duration="2000"
              >
                <div className="detect">
                  <div className="cont">
                    <div className="icon">
                      <img
                        src="/images/layer-b.svg"
                        alt=""
                        loading="lazy"
                        className="img-i"
                      />
                    </div>
                    <h1>Ground Water Detection</h1>
                    <p>
                      Using advanced geophysical survey equipment, we accurately
                      identify underground water-bearing zones before drilling
                      begins.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div
                className="card"
                data-aos="zoom-in"
                data-aos-delay="500"
                data-aos-duration="2500"
              >
                <div className="drill">
                  <div className="cont">
                    <div className="icon">
                      <img
                        src="/images/water-pump-b.svg"
                        alt=""
                        loading="lazy"
                        className="img-i"
                      />
                    </div>
                    <h1>Water Drilling</h1>
                    <p>
                      We provide professional borehole drilling services using
                      modern equipment and experienced technicians to reach
                      reliable groundwater sources.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="process"
            data-aos="zoom-in"
            data-aos-delay="600"
            data-aos-duration="3000"
          >
            <div className="row row-cols-1 row-cols-md-2 g-4">
              <div className="col-md-6">
                <div className="process-det">
                  <h1>We Handle Projects On time</h1>
                  <p>
                    Our commitment to timely project completion ensures that you
                    receive your water drilling services without unnecessary
                    delays.
                  </p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="process-ill">
                  <div className="process-circle">
                    <h2>
                      Jeevan <br />
                      Drilling
                    </h2>
                    <div className="first-p-bg">
                      <div className="first-p">
                        <div className="p">Site Survey & Planning</div>
                      </div>
                    </div>
                    <div className="second-p-bg">
                      <div className="second-p">
                        <div className="p">Permits & Registration</div>
                      </div>
                    </div>
                    <div className="third-p-bg">
                      <div className="third-p">
                        <div className="p">
                          Water <br />
                          Drilling
                        </div>
                      </div>
                    </div>
                    <div className="fourth-p-bg">
                      <div className="fourth-p">
                        <div className="p">Project Handover</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="why-us">
        <div className="container">
          <p
            className="tagline"
            data-aos="zoom-in"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            WHY US
          </p>
          <h1 data-aos="zoom-in" data-aos-delay="300" data-aos-duration="1500">
            Why You Should Consider <br />
            Working With Us
          </h1>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            <div className="col">
              <div
                className="card"
                data-aos="zoom-in"
                data-aos-delay="400"
                data-aos-duration="2000"
              >
                <div className="why-icon">
                  <i class="bi bi-stopwatch"></i>
                </div>
                <h2>Punctuality</h2>
                <p>
                  We deliver your project on time, we take pride in our timely
                  delivery.
                </p>
              </div>
            </div>
            <div className="col">
              <div
                className="card"
                data-aos="zoom-in"
                data-aos-delay="500"
                data-aos-duration="2500"
              >
                <div className="why-icon">
                  <i class="bi bi-cash-stack"></i>
                </div>
                <h2>Affordability</h2>
                <p>
                  Our services are cost friendly and reasonable considering the
                  quality of service we deliver.
                </p>
              </div>
            </div>
            <div className="col">
              <div
                className="card"
                data-aos="zoom-in"
                data-aos-delay="600"
                data-aos-duration="3000"
              >
                <div className="why-icon">
                  <i class="bi bi-person-gear"></i>
                </div>
                <h2>Professionalism</h2>
                <p>
                  We have a team of professional engineers, technicians ready
                  for your project.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="projects">
        <div className="container">
          <p
            className="tagline"
            data-aos="zoom-in"
            data-aos-delay="300"
            data-aos-duration="1500"
          >
            OUR PROJECTS
          </p>
          <h1 data-aos="zoom-in" data-aos-delay="200" data-aos-duration="1000">
            Projects We Proudly Deliver
            <br /> To Our Clients
          </h1>
          <div className="view-all-projects">
            <Link
              to="#"
              className="view-all-projects-link"
              data-aos="fade-right"
              data-aos-delay="400"
              data-aos-duration="2000"
            >
              View All <i className="bi bi-arrow-right"></i>
            </Link>
          </div>
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            <div className="col">
              <div
                className="card"
                data-aos="zoom-in"
                data-aos-delay="200"
                data-aos-duration="500"
              >
                <img
                  src="/images/pexels-freek-wolsink-508219-31249536.jpg"
                  alt="Project Shot"
                />
                <div className="project-details">
                  <div className="project-type">Water Drilling</div>
                  <Link to="#" className="project-link">
                    <h2>Water Drilling Project at Ilazo Primary School.</h2>
                  </Link>
                  <p>
                    We successfully completed a water drilling project at Ilazo
                    Primary School, providing them with a reliable water source
                    for their students and staff.
                  </p>
                </div>
              </div>
            </div>
            <div className="col">
              <div
                className="card"
                data-aos="zoom-in"
                data-aos-delay="300"
                data-aos-duration="1000"
              >
                <img
                  src="/images/valerie-v-4QzsYY-7lKo-unsplash.jpg"
                  alt="Project Shot"
                />
                <div className="project-details">
                  <div className="project-type">Ground Water Detection</div>
                  <Link to="#" className="project-link">
                    <h2>
                      Ground Water Detection at a Residential Area in Singida
                      Tanzania
                    </h2>
                  </Link>
                  <p>
                    We have successful done technical survey to detect ground
                    water at Singida Tanzania, providing them with a reliable
                    water source for their residents.
                  </p>
                </div>
              </div>
            </div>
            <div className="col">
              <div
                className="card"
                data-aos="zoom-in"
                data-aos-delay="400"
                data-aos-duration="1500"
              >
                <img
                  src="/images/roman-KpbNu0PoWPI-unsplash.jpg"
                  alt="Project Shot"
                />
                <div className="project-details">
                  <div className="project-type">Water Drilling</div>
                  <Link to="#" className="project-link">
                    <h2>
                      Water Drilling Project at Dodoma City Council Office.
                    </h2>
                  </Link>
                  <p>
                    We successfully completed a water drilling project at Dodoma
                    City Council Office, providing them with a reliable water
                    source for their students and staff.
                  </p>
                </div>
              </div>
            </div>
            <div className="col">
              <div
                className="card"
                data-aos="zoom-in"
                data-aos-delay="500"
                data-aos-duration="2000"
              >
                <img
                  src="/images/pexels-freek-wolsink-508219-31249536.jpg"
                  alt="Project Shot"
                />
                <div className="project-details">
                  <div className="project-type">Ground Water Detection</div>
                  <Link to="#" className="project-link">
                    <h2>
                      Ground Water Detection at a Residential Area in Singida
                      Tanzania
                    </h2>
                  </Link>
                  <p>
                    We have successful done technical survey to detect ground
                    water at Singida Tanzania project funded by the regional
                    water authority, providing them with a reliable water source
                    for their residents.
                  </p>
                </div>
              </div>
            </div>
            <div className="col">
              <div
                className="card"
                data-aos="zoom-in"
                data-aos-delay="600"
                data-aos-duration="2500"
              >
                <img src="/images/pexels-paul-7910062.jpg" alt="Project Shot" />
                <div className="project-details">
                  <div className="project-type">Water Drilling</div>
                  <Link to="#" className="project-link">
                    <h2>Water Drilling Project at Nyamongo Geita.</h2>
                  </Link>
                  <p>
                    We successfully completed a water drilling project at Dodoma
                    City Council Office, providing them with a reliable water
                    source for their students and staff.
                  </p>
                </div>
              </div>
            </div>
            <div className="col">
              <div
                className="card"
                data-aos="zoom-in"
                data-aos-delay="700"
                data-aos-duration="3000"
              >
                <img
                  src="/images/valerie-v-PDjpA1yeonw-unsplash.jpg"
                  alt="Project Shot"
                />
                <div className="project-details">
                  <div className="project-type">Ground Water Detection</div>
                  <Link to="#" className="project-link">
                    <h2>
                      Ground Water Detection at a St. John's University in
                      Dodoma Tanzania
                    </h2>
                  </Link>
                  <p>
                    We have successful done technical survey to detect ground
                    water at St. John's University in Dodoma Tanzania project
                    funded by the regional water authority, providing them with
                    a reliable water source for their students and staff.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="feedback">
        <div className="container">
          <p
            className="tagline"
            data-aos="zoom-in"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            TESTIMONIALS
          </p>
          <h1 data-aos="zoom-in" data-aos-delay="300" data-aos-duration="1500">
            What Our Satisfied Clients <br />
            Say About Us
          </h1>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            <div className="col">
              <div
                className="card"
                data-aos="zoom-in"
                data-aos-delay="200"
                data-aos-duration="1000"
              >
                <div className="feedback-icons">
                  <div className="row">
                    <div className="col quote">
                      <i class="bi bi-quote"></i>
                    </div>
                    <div className="col stars">
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                    </div>
                  </div>
                </div>
                <p className="feedback-text">
                  Jeevan Drilling has been an excellent partner in providing us
                  with reliable water solutions. Their expertise and
                  professionalism are unmatched.
                </p>
                <div className="client-info">
                  <h6>John Doe</h6>
                  <p>Project Manager, XYZ Corporation</p>
                </div>
              </div>
            </div>
            <div className="col">
              <div
                className="card"
                data-aos="zoom-in"
                data-aos-delay="300"
                data-aos-duration="1500"
              >
                <div className="feedback-icons">
                  <div className="row">
                    <div className="col quote">
                      <i class="bi bi-quote"></i>
                    </div>
                    <div className="col stars">
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star"></i>
                    </div>
                  </div>
                </div>
                <p className="feedback-text">
                  Jeevan Drilling has been an excellent partner in providing us
                  with reliable water solutions. Their expertise and
                  professionalism are unmatched.
                </p>
                <div className="client-info">
                  <h6>John Doe</h6>
                  <p>Project Manager, XYZ Corporation</p>
                </div>
              </div>
            </div>
            <div className="col">
              <div
                className="card"
                data-aos="zoom-in"
                data-aos-delay="400"
                data-aos-duration="2000"
              >
                <div className="feedback-icons">
                  <div className="row">
                    <div className="col quote">
                      <i class="bi bi-quote"></i>
                    </div>
                    <div className="col stars">
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                      <i class="bi bi-star-fill"></i>
                    </div>
                  </div>
                </div>
                <p className="feedback-text">
                  Jeevan Drilling has been an excellent partner in providing us
                  with reliable water solutions. Their expertise and
                  professionalism are unmatched.
                </p>
                <div className="client-info">
                  <h6>John Doe</h6>
                  <p>Project Manager, XYZ Corporation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="faqs">
        <div className="container">
          <div className="row row-cols-1 row-cols-md-2 g-4">
            <div className="col-md-5">
              <p
                className="tagline"
                data-aos="zoom-in"
                data-aos-delay="200"
                data-aos-duration="1000"
              >
                FAQS
              </p>
              <h1
                data-aos="zoom-in"
                data-aos-delay="300"
                data-aos-duration="2000"
              >
                Frequently Asked Questions from Our Clients
              </h1>
            </div>
            <div className="col-md-7">
              <div class="accordion" id="accordionFlushExample">
                <div
                  class="accordion-item"
                  data-aos="zoom-in"
                  data-aos-delay="200"
                  data-aos-duration="500"
                >
                  <h2 class="accordion-header">
                    <button
                      class="accordion-button collapsed shadow-none"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseOne"
                      aria-expanded="false"
                      aria-controls="flush-collapseOne"
                    >
                      How do I know if my property has underground water?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseOne"
                    class="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div class="accordion-body">
                      We use professional groundwater detection techniques and
                      geological assessments to identify potential underground
                      water sources. Our team evaluates your location in Kisasa,
                      Dodoma, and surrounding areas to determine the most
                      suitable drilling point.
                    </div>
                  </div>
                </div>
                <div
                  class="accordion-item"
                  data-aos="zoom-in"
                  data-aos-delay="300"
                  data-aos-duration="1000"
                >
                  <h2 class="accordion-header">
                    <button
                      class="accordion-button collapsed shadow-none"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseTwo"
                      aria-expanded="false"
                      aria-controls="flush-collapseTwo"
                    >
                      How long does it take to drill a water borehole?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseTwo"
                    class="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div class="accordion-body">
                      The drilling period depends on the ground conditions, soil
                      and rock formations, and the depth required. However, our
                      team works efficiently to complete every project within
                      the agreed timeframe while maintaining high-quality
                      standards.
                    </div>
                  </div>
                </div>
                <div
                  class="accordion-item"
                  data-aos="zoom-in"
                  data-aos-delay="400"
                  data-aos-duration="1500"
                >
                  <h2 class="accordion-header">
                    <button
                      class="accordion-button collapsed shadow-none"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseThree"
                      aria-expanded="false"
                      aria-controls="flush-collapseThree"
                    >
                      How deep should a water borehole be?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseThree"
                    class="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div class="accordion-body">
                      Borehole depth varies depending on the geological
                      structure and availability of underground water in your
                      area. We assess each location individually to determine
                      the appropriate drilling depth for a reliable water
                      supply.
                    </div>
                  </div>
                </div>
                <div
                  class="accordion-item"
                  data-aos="zoom-in"
                  data-aos-delay="500"
                  data-aos-duration="2000"
                >
                  <h2 class="accordion-header">
                    <button
                      class="accordion-button collapsed shadow-none"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseFour"
                      aria-expanded="false"
                      aria-controls="flush-collapseFour"
                    >
                      Do you provide water drilling services outside Kisasa,
                      Dodoma?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseFour"
                    class="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div class="accordion-body">
                      Yes! Although we are based in Kisasa, Dodoma, we serve
                      clients across Dodoma and surrounding regions. Whether you
                      need water drilling for residential, commercial,
                      agricultural, or institutional purposes, we are ready to
                      assist.
                    </div>
                  </div>
                </div>
                <div
                  class="accordion-item"
                  data-aos="zoom-in"
                  data-aos-delay="600"
                  data-aos-duration="2500"
                >
                  <h2 class="accordion-header">
                    <button
                      class="accordion-button collapsed shadow-none"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseFive"
                      aria-expanded="false"
                      aria-controls="flush-collapseFive"
                    >
                      What happens after the borehole has been drilled?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseFive"
                    class="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div class="accordion-body">
                      After drilling, we can assist with essential services such
                      as borehole development, pump installation, water testing,
                      and other related solutions to help ensure your borehole
                      is ready for use.
                    </div>
                  </div>
                </div>
                <div
                  class="accordion-item"
                  data-aos="zoom-in"
                  data-aos-delay="700"
                  data-aos-duration="3000"
                >
                  <h2 class="accordion-header">
                    <button
                      class="accordion-button collapsed shadow-none"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseSix"
                      aria-expanded="false"
                      aria-controls="flush-collapseSix"
                    >
                      How can I request a quotation for water drilling services?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseSix"
                    class="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div class="accordion-body">
                      Getting started is easy! Simply contact our team through
                      phone, WhatsApp, or our website. Share your project
                      location and requirements, and we will guide you through
                      the assessment process and provide a quotation based on
                      your needs.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div
          className="cta container"
          data-aos="zoom-in"
          data-aos-delay="200"
          data-aos-duration="1000"
        >
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="circle1"></div>
                <div className="circle2"></div>
                <div className="circle3"></div>
                <div className="circle4"></div>
                <div className="cta-body">
                  <h1
                    className="text-center"
                    data-aos="fade-down"
                    data-aos-delay="300"
                    data-aos-duration="1500"
                  >
                    Ready to Tap Into Clean Groundwater?
                  </h1>
                  <p
                    className="text-center"
                    data-aos="fade-down"
                    data-aos-delay="400"
                    data-aos-duration="2000"
                  >
                    From geological surveys to final pump testing, we handle the
                    entire process.
                  </p>
                  <div className="text-center">
                    <Link
                      to="/contacts"
                      className="btn c-btn"
                      onClick={() =>
                        window.scrollTo({ top: 0, behavior: "instant" })
                      }
                      data-aos="fade-down"
                      data-aos-delay="500"
                      data-aos-duration="2500"
                    >
                      Hire Us
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="contacts">
        <div className="container">
          <p
            className="tagline"
            data-aos="zoom-in"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            OUR CONTACTS
          </p>
          <h1 data-aos="zoom-in" data-aos-delay="300" data-aos-duration="2000">
            Get In Touch With Us
          </h1>
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-2 g-4">
            <div className="col">
              <div
                className="contacts-card"
                data-aos="zoom-in"
                data-aos-delay="200"
                data-aos-duration="1000"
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
                        <h3>+255 712 345 678</h3>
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
                data-aos-delay="300"
                data-aos-duration="1500"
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
                        <h3>info@jeevandrilling.com</h3>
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
                data-aos-delay="400"
                data-aos-duration="2000"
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
                        <h3>jeevandrilling</h3>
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
                data-aos-duration="2500"
              >
                <div className="row">
                  <div className="col-md-3">
                    <div className="contacts-icon">
                      <i className="bi bi-geo-alt"></i>
                    </div>
                  </div>
                  <div className="col-md-9">
                    <div className="contacts-details">
                      <h6>OFFICE LOCATION</h6>
                      <Link
                        to="https://www.google.com/maps/place/Jeevan+drilling+company+ltd/@-6.1806982,35.7908639,17z/data=!4m14!1m7!3m6!1s0x184de5ffeddcdfc7:0x2554a8ae8f0310b1!2sJeevan+drilling+company+ltd!8m2!3d-6.1807035!4d35.7934388!16s%2Fg%2F11q4jr5_py!3m5!1s0x184de5ffeddcdfc7:0x2554a8ae8f0310b1!8m2!3d-6.1807035!4d35.7934388!16s%2Fg%2F11q4jr5_py?entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D"
                        className="contacts-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <h3>Kisasa Dodoma, Tanzania</h3>
                      </Link>
                    </div>
                  </div>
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

export default Home;
