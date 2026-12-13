
import React, { useEffect } from "react";
import { motion } from "framer-motion";

import Navbar from "./components/Navbar/Navbar";
import HeroSection from "./components/HeroSection/HeroSection";

import {
  ShieldCheck,
  Clock,
  Award,
  Headset,
  ArrowRight,
  Zap,
  Camera,
  Flame,
  Tv,
  Droplets,
  Settings,
  Phone,
  ChevronDown
} from "lucide-react";

import "./App.css";

// Services Data
const services = [
  {
    icon: Zap,
    title: "Electrical Services",
    desc: "Professional wiring, lighting, installation and electrical repairs.",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=700"
  },
  {
    icon: Camera,
    title: "CCTV Installation",
    desc: "Advanced CCTV cameras, security systems and remote monitoring.",
    image: "https://images.unsplash.com/photo-1558008258-3256797b43f3?w=700"
  },
  {
    icon: Tv,
    title: "TV Installation",
    desc: "Professional LED TV wall mounting and setup services.",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=700"
  },
  {
    icon: Droplets,
    title: "Geyser Services",
    desc: "Geyser installation, maintenance and troubleshooting.",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=700"
  },
  {
    icon: Flame,
    title: "Fire Alarm Systems",
    desc: "Fire alarm installation, smoke detectors and safety systems.",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=700"
  },
  {
    icon: Settings,
    title: "AMC Services",
    desc: "Annual maintenance contracts for homes and commercial spaces.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=700"
  }
];

// Why Choose Us Data
const features = [
  {
    icon: ShieldCheck,
    title: "Trusted Professionals",
    text: "Reliable and experienced technicians."
  },
  {
    icon: Clock,
    title: "On-Time Service",
    text: "Convenient scheduling and quick response."
  },
  {
    icon: Award,
    title: "Quality Work",
    text: "Professional installation and maintenance."
  },
  {
    icon: Headset,
    title: "Customer Support",
    text: "Support whenever you need assistance."
  }
];

// FAQ Data
const faqs = [
  {
    q: "How can I book a service?",
    a: "Select your required service, submit your details and preferred appointment. Our team will contact you to confirm."
  },
  {
    q: "Can I track my service booking?",
    a: "Once booking and tracking functionality is connected, you can view technician assignment and service progress from your customer account."
  },
  {
    q: "Do you provide AMC services?",
    a: "Yes. We offer annual maintenance plans for eligible electrical, CCTV and safety systems."
  },
  {
    q: "Can I purchase products online?",
    a: "Our product ordering system allows customers to select products and submit their order details online. Our team will contact them to confirm."
  }
];

function App() {
  const [openFaq, setOpenFaq] = React.useState(0);

  // Start at the top when opening the homepage directly.
  // Preserve hash navigation such as /#contact.
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant"
      });
    }
  }, []);

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Home / Hero Section */}
      <div id="home">
        <HeroSection />
      </div>

      {/* Trust Section */}
      <section className="trust-section">
        {features.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              className="trust-item"
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Icon size={28} />

              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Services Section */}
      <section className="section services-section" id="services">
        <div className="section-heading">
          <span className="eyebrow">WHAT WE DO</span>

          <h2>Complete Solutions for Every Space</h2>

          <p>
            From electrical installations to advanced security systems,
            we take care of all your technical service requirements.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                className="service-card"
                key={service.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -8 }}
              >
                <div className="service-image">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                  />
                </div>

                <div className="service-content">
                  <div className="service-icon">
                    <Icon size={23} />
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.desc}</p>

                  <a href="/#contact">
                    Explore Service <ArrowRight size={16} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-section" id="booking">
        <div>
          <span className="eyebrow">
            NEED PROFESSIONAL ASSISTANCE?
          </span>

          <h2>Let's Take Care of Your Space.</h2>

          <p>
            Book professional installation, repair or maintenance services.
          </p>
        </div>

        <a href="/book-service" className="primary-btn">
          Book a Service <ArrowRight size={18} />
        </a>
      </section>

      {/* AMC Section */}
      <section className="section amc-section" id="amc">
        <div className="amc-content">
          <span className="eyebrow">
            ANNUAL MAINTENANCE CONTRACT
          </span>

          <h2>Prevent Problems Before They Happen.</h2>

          <p>
            Keep your electrical and security systems operating reliably
            with scheduled maintenance and professional inspections.
          </p>

          <a href="/#contact" className="outline-btn">
            Explore AMC Plans <ArrowRight size={17} />
          </a>
        </div>

        <div className="amc-image">
          <img
            src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1000"
            alt="Maintenance technician"
            loading="lazy"
          />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section faq-section" id="faq">
        <div className="section-heading">
          <span className="eyebrow">HELP CENTER</span>

          <h2>Frequently Asked Questions</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div className="faq-item" key={index}>
              <button
                className="faq-question"
                onClick={() =>
                  setOpenFaq(openFaq === index ? -1 : index)
                }
                aria-expanded={openFaq === index}
              >
                {faq.q}

                <ChevronDown
                  className={openFaq === index ? "rotated" : ""}
                />
              </button>

              {openFaq === index && (
                <p className="faq-answer">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <div>
          <span className="eyebrow">GET IN TOUCH</span>

          <h2>Need a Service? We're Here to Help.</h2>

          <p>
            Contact our team for installations, repairs and maintenance.
          </p>
        </div>

        <a href="tel:+919490051199" className="primary-btn">
          <Phone size={18} />
          Call Us
        </a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <a className="brand footer-brand" href="/#home">
          <Zap fill="#ff9d27" color="#ff9d27" />
          Midnight <span>Electric</span>
        </a>

        <p>Powering Spaces. Securing What Matters.</p>

        <div className="footer-links">
          <a href="/#home">Home</a>
          <a href="/#services">Services</a>
          <a href="/products">Products</a>
          <a href="/#amc">AMC</a>
          <a href="/#faq">FAQ</a>
          <a href="/#contact">Contact</a>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Midnight Electric. All rights reserved.
        </div>
      </footer>
    </>
  );
}

export default App;
