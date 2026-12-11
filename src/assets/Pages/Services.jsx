import React from "react";
import "./Css/style.css";
import Swiper from "swiper";
import { Autoplay, Navigation } from "swiper/modules";
import { Link } from "react-router";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Services() {
  return (
    <>
      <Navbar />
      <div className="body-heading services-heading">
        {/*<div className="circle1"></div>
        <div className="circle2"></div>*/}
        <div className="container">
          <h4
            className="tagline"
            data-aos="zoom-in"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            SERVICES
          </h4>
          <h1 data-aos="zoom-in" data-aos-delay="300" data-aos-duration="2000">
            Our Services, Offered <br />
            with Quality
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
            OUR SERVICES
          </h4>
          <h1 data-aos="zoom-in" data-aos-delay="300" data-aos-duration="2000">
            Services Offered by Jeevan <br />
            Drilling Company
          </h1>
          <div className="story-body services .services-p">
            <div className="row row-cols-1 row-cols-md-1 row-cols-lg-2 g-water g-4">
              <div className="col col-md-5">
                <img
                  src="/images/detect.jpg"
                  alt="Service"
                  data-aos="zoom-in"
                  data-aos-delay="500"
                  data-aos-duration="2500"
                />
              </div>
              <div className="col col-md-7">
                <h1
                  data-aos="zoom-in"
                  data-aos-delay="200"
                  data-aos-duration="1000"
                >
                  Ground Water Detection
                </h1>
                <p
                  data-aos="zoom-in"
                  data-aos-delay="300"
                  data-aos-duration="1500"
                >
                  At Jeevan Drilling, our Groundwater Detection service is
                  designed to help property owners, farmers, businesses, and
                  institutions identify potential underground water sources
                  before drilling begins. Using professional geophysical
                  surveying techniques and geological assessments, we
                  investigate underground formations to identify suitable
                  locations where groundwater is likely to be found. This helps
                  minimize unnecessary drilling costs, reduce risks, and improve
                  the chances of locating a reliable water source.
                </p>
                <p
                  data-aos="zoom-in"
                  data-aos-delay="400"
                  data-aos-duration="2000"
                >
                  We carefully assess the geological characteristics of the
                  site, examine underground formations, and evaluate potential
                  water-bearing zones to determine the most suitable drilling
                  location and estimated depth. Our goal is to provide clients
                  with reliable site assessment and informed recommendations
                  that lay the foundation for successful borehole drilling.
                </p>
              </div>
            </div>
            <div className="row row-cols-1 row-cols-lg-2 w-drilling g-4">
              <div className="col-md-7">
                <h1
                  data-aos="zoom-in"
                  data-aos-delay="200"
                  data-aos-duration="1000"
                >
                  Water Drilling
                </h1>
                <p
                  data-aos="zoom-in"
                  data-aos-delay="300"
                  data-aos-duration="1500"
                >
                  Jeevan Drilling provides professional water drilling services
                  aimed at helping households, farms, commercial establishments,
                  institutions, and communities gain access to reliable
                  groundwater supplies. With the right drilling equipment,
                  technical expertise, and careful planning, we undertake
                  borehole drilling projects designed to reach underground
                  water-bearing formations while considering the geological
                  conditions of each site.
                </p>
                <p
                  data-aos="zoom-in"
                  data-aos-delay="400"
                  data-aos-duration="2000"
                >
                  Our drilling process is carried out with attention to safety,
                  efficiency, and quality workmanship. From preparing the
                  drilling site and penetrating underground formations to
                  installing borehole casing and conducting borehole
                  development, we strive to deliver dependable water
                  infrastructure that serves our clients for years to come.
                </p>
              </div>
              <div className="col-md-5">
                <img
                  src="/images/drill.png"
                  alt="Service"
                  data-aos="zoom-in"
                  data-aos-delay="500"
                  data-aos-duration="2500"
                />
              </div>
            </div>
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
                        From geological surveys to final pump testing, we handle
                        the entire process.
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
        </div>
      </div>

      <Footer />
    </>
  );
}
export default Services;
