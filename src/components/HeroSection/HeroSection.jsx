
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ServiceIcons from "../ServiceIcons/ServiceIcons";
import "./HeroSection.css";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-background" />

      <div className="hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -45 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <span className="hero-tag">
            ELECTRICAL · SECURITY · INSTALLATION
          </span>

          <h1>
            Complete Electrical
            <br />
            <span>& Security Solutions</span>
          </h1>

          <p className="hero-subtitle">
            Installation <span>|</span> Repair
            <span>|</span> Maintenance <span>|</span> AMC
          </p>

          <ServiceIcons />

          <div className="hero-buttons">
            <a href="/book-service" className="primary-btn">
              Book a Service <ArrowRight size={18} />
            </a>

            <a href="/products" className="outline-btn hero-products-btn">
              Book Products <ArrowRight size={18} />
            </a>

            <a href="#services" className="outline-btn">
              Explore Services
            </a>
          </div>

          <div className="hero-note">
            Professional solutions for homes and businesses.
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <img
            src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200"
            alt="Professional technician at work"
          />

          <div className="image-caption">
            <span className="live-dot" />
            Professional Installation & Maintenance
          </div>
        </motion.div>
      </div>
    </section>
  );
}
