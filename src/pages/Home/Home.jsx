
import React from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import ServiceIcons from "../components/ServiceIcons";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-page">
      <Navbar />

      <main>
        <HeroSection />
        <ServiceIcons />

        {/* About Section */}
        <section className="about-section" id="about">
          <div className="about-content">
            <span className="section-tag">WHO WE ARE</span>

            <h2>
              Powering Your World with
              <span> Reliable Solutions.</span>
            </h2>

            <p>
              Midnight Electric provides reliable electrical services,
              security solutions and quality products for homes and
              businesses. From installations to maintenance, we make
              everyday living safer and easier.
            </p>

            <a href="#contact" className="primary-btn">
              Discover More <span>↗</span>
            </a>
          </div>

          <div className="about-visual">
            <div className="about-image-card">
              <div className="about-image-overlay">
                <span>YOUR TRUSTED ELECTRICAL PARTNER</span>
                <h3>Power. Safety. Reliability.</h3>
              </div>
            </div>

            <div className="experience-card">
              <span className="experience-icon">⚡</span>
              <div>
                <h3>Quality First</h3>
                <p>Every connection matters.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="home-services" id="services">
          <div className="section-heading">
            <span className="section-tag">WHAT WE DO</span>
            <h2>Complete Solutions. <span>One Destination.</span></h2>
            <p>
              Professional electrical, security and home installation
              services designed around your needs.
            </p>
          </div>

          <div className="home-service-grid">
            {[
              {
                icon: "⚡",
                title: "Electrical Works",
                description:
                  "Wiring, installations, repairs and complete electrical solutions.",
              },
              {
                icon: "📹",
                title: "CCTV Installation",
                description:
                  "Smart surveillance systems to protect your property.",
              },
              {
                icon: "🔥",
                title: "Fire Alarm Systems",
                description:
                  "Fire detection and alarm solutions for better safety.",
              },
              {
                icon: "🛠️",
                title: "Repairs & Maintenance",
                description:
                  "Reliable maintenance and repair for your electrical equipment.",
              },
              {
                icon: "📺",
                title: "TV & Geyser Fitting",
                description:
                  "Professional installation and fitting services at your location.",
              },
              {
                icon: "📋",
                title: "Annual Maintenance",
                description:
                  "Convenient AMC plans to keep your systems running smoothly.",
              },
            ].map((service, index) => (
              <div className="home-service-card" key={index}>
                <div className="service-card-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact">Explore Service ↗</a>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="why-section">
          <div className="why-heading">
            <span className="section-tag">WHY MIDNIGHT ELECTRIC</span>
            <h2>
              Service You Can Trust.
              <span> Quality You Can Feel.</span>
            </h2>
          </div>

          <div className="why-grid">
            <div className="why-card">
              <span>01</span>
              <h3>Expert Technicians</h3>
              <p>Professional support for your electrical and installation needs.</p>
            </div>

            <div className="why-card">
              <span>02</span>
              <h3>Quality Products</h3>
              <p>Carefully selected products for reliable everyday performance.</p>
            </div>

            <div className="why-card">
              <span>03</span>
              <h3>Transparent Pricing</h3>
              <p>Clear communication about service requirements and pricing.</p>
            </div>

            <div className="why-card">
              <span>04</span>
              <h3>Customer Support</h3>
              <p>Support throughout your booking and service experience.</p>
            </div>
          </div>
        </section>

        {/* AMC Section */}
        <section className="amc-section" id="amc">
          <div>
            <span className="section-tag">LONG-TERM PROTECTION</span>
            <h2>
              Protect Your Systems.
              <span> Prevent Unexpected Problems.</span>
            </h2>
            <p>
              Keep your electrical and security systems in good condition
              with our Annual Maintenance Contract plans.
            </p>
            <a href="#contact" className="primary-btn">
              Enquire About AMC ↗
            </a>
          </div>

          <div className="amc-icon">🛡️</div>
        </section>

        {/* Contact CTA */}
        <section className="contact-section" id="contact">
          <span className="section-tag">LET'S GET STARTED</span>
          <h2>
            Need a Reliable
            <span> Electrical Partner?</span>
          </h2>
          <p>
            From a small repair to a complete installation, we're ready
            to help.
          </p>
          <a href="tel:+919490051199" className="primary-btn">
            Contact Us Now ↗
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="home-footer">
        <div>
          <h3>MIDNIGHT<span> ELECTRIC.</span></h3>
          <p>Powering homes. Protecting businesses.</p>
        </div>

        <p>© {new Date().getFullYear()} Midnight Electric. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
