import React from "react";
import "./Css/style.css";
import Swiper from "swiper";
import { Autoplay, Navigation } from "swiper/modules";
import { Link } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";

function About() {
  return (
    <>
      <Navbar />
      <div className="body-heading">
        {/*<div className="circle1"></div>
        <div className="circle2"></div>*/}
        <div className="container">
          <h4
            className="tagline"
            data-aos="zoom-in"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            ABOUT US
          </h4>
          <h1 data-aos="zoom-in" data-aos-delay="300" data-aos-duration="2000">
            Jeevan Drilling, A Water <br />
            Drilling Company
          </h1>
        </div>
      </div>
      <div className="body">
        <div className="container">
          <h4
            className="tagline"
            data-aos="zoom-in"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            OUR STORY
          </h4>
          <h1 data-aos="zoom-in" data-aos-delay="300" data-aos-duration="2000">
            About Jeevan Drilling <br />
            Company
          </h1>
          <div className="story-body">
            <div className="row abt-row row-cols-1 row-cols-md-1 row-cols-lg-2 g-4">
              <div className="col abt-img">
                <img
                  src="/images/jeevan-abt.jfif"
                  alt="about image"
                  data-aos="zoom-in"
                  data-aos-delay="400"
                  data-aos-duration="2000"
                />
              </div>
              <div className="col">
                <p
                  data-aos="zoom-in"
                  data-aos-delay="500"
                  data-aos-duration="2500"
                >
                  Jeevan Drilling is a professional water solutions company
                  based in Kisasa, Dodoma, Tanzania, dedicated to providing
                  reliable and sustainable groundwater solutions. We specialize
                  in two essential services: Groundwater Detection and Water
                  Drilling, helping individuals, businesses, farmers, and
                  institutions access clean and dependable water. Through modern
                  techniques, technical expertise, and a commitment to quality,
                  we strive to make water accessible to every community we
                  serve.
                </p>
                <p
                  data-aos="zoom-in"
                  data-aos-delay="600"
                  data-aos-duration="3000"
                >
                  Our Groundwater Detection service uses professional geological
                  assessment techniques to identify potential underground water
                  sources and determine suitable drilling locations. Through our
                  Water Drilling service, we transform these findings into
                  practical water supply solutions, delivering carefully
                  executed borehole drilling projects that meet our clients'
                  needs. From initial site assessment to drilling, we prioritize
                  efficiency, safety, and customer satisfaction at every stage.
                </p>
              </div>
            </div>

            <div className="row row-cols-1 row-cols-md-2 g-4 mission-vision">
              <div className="col">
                <div
                  className="body-card mission"
                  data-aos="zoom-in"
                  data-aos-delay="200"
                  data-aos-duration="1000"
                >
                  <div className="body-icon">
                    <i class="bi bi-crosshair"></i>
                  </div>
                  <h2>Mission</h2>
                  <p>
                    To provide reliable, affordable, and sustainable groundwater
                    detection and drilling solutions that improve access to
                    clean water, support economic development, and enhance the
                    well-being of communities.
                  </p>
                </div>
              </div>
              <div className="col">
                <div
                  className="body-card vision"
                  data-aos="zoom-in"
                  data-aos-delay="300"
                  data-aos-duration="2000"
                >
                  <div className="body-icon">
                    <i class="bi bi-binoculars"></i>
                  </div>
                  <h2>Vision</h2>
                  <p>
                    To become a leading and trusted water solutions company in
                    Tanzania, recognized for excellence, innovation, and our
                    contribution to sustainable water accessibility.
                  </p>
                </div>
              </div>
            </div>

            <p data-aos="zoom-in" data-aos-delay="200" data-aos-duration="1000">
              At Jeevan Drilling, we understand that every water project is
              unique, and that finding a reliable water source is an important
              investment for every home, business, farm, and institution. That
              is why we approach every project with careful planning, technical
              expertise, and a strong commitment to delivering dependable
              results. From identifying potential underground water sources to
              executing professional borehole drilling, we work closely with our
              clients to ensure that every solution is tailored to their
              specific needs, location, and expectations.
            </p>

            <p data-aos="zoom-in" data-aos-delay="300" data-aos-duration="2000">
              Our commitment goes beyond simply detecting and drilling for
              water; it is about creating lasting solutions that improve lives,
              strengthen communities, and support economic growth. We take pride
              in being part of the journey towards a future where access to
              reliable water is no longer a challenge but an opportunity for
              growth and development. With Jeevan Drilling, you are choosing
              dedication, reliability, and a trusted partner committed to
              bringing water closer to you.
            </p>
            <div className="core-values">
              <h4
                className="tagline"
                data-aos="zoom-in"
                data-aos-delay="200"
                data-aos-duration="1000"
              >
                CORE VALUES
              </h4>
              <h1
                data-aos="zoom-in"
                data-aos-delay="300"
                data-aos-duration="2000"
              >
                Our Core Values in Providing Our <br />
                Services to Clients
              </h1>
              <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                <div className="col">
                  <div
                    className="body-card"
                    data-aos="zoom-in"
                    data-aos-delay="200"
                    data-aos-duration="1000"
                  >
                    <div className="body-icon">
                      <i class="bi bi-gear"></i>
                    </div>
                    <h2>Integrity</h2>
                    <p>
                      We uphold honesty, transparency, and professionalism in
                      everything we do.
                    </p>
                  </div>
                </div>
                <div className="col">
                  <div
                    className="body-card"
                    data-aos="zoom-in"
                    data-aos-delay="300"
                    data-aos-duration="1500"
                  >
                    <div className="body-icon">
                      <i class="bi bi-award"></i>
                    </div>
                    <h2>Quality</h2>
                    <p>
                      We are committed to delivering high-quality services and
                      dependable results.
                    </p>
                  </div>
                </div>
                <div className="col">
                  <div
                    className="body-card"
                    data-aos="zoom-in"
                    data-aos-delay="400"
                    data-aos-duration="2000"
                  >
                    <div className="body-icon">
                      <i class="bi bi-patch-check"></i>
                    </div>
                    <h2>Customer Satisfaction</h2>
                    <p>
                      We put our clients' needs first and strive to exceed their
                      expectations.
                    </p>
                  </div>
                </div>
                <div className="col">
                  <div
                    className="body-card"
                    data-aos="zoom-in"
                    data-aos-delay="500"
                    data-aos-duration="2500"
                  >
                    <div className="body-icon">
                      <i class="bi bi-lightbulb"></i>
                    </div>
                    <h2>Innovation</h2>
                    <p>
                      We embrace modern technology and effective techniques to
                      improve our services.
                    </p>
                  </div>
                </div>
                <div className="col">
                  <div
                    className="body-card"
                    data-aos="zoom-in"
                    data-aos-delay="600"
                    data-aos-duration="3000"
                  >
                    <div className="body-icon">
                      <i class="bi bi-recycle"></i>
                    </div>
                    <h2>Sustainabiity</h2>
                    <p>
                      We promote responsible groundwater exploration and
                      sustainable water management.
                    </p>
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
export default About;
