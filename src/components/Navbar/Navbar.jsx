
import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { Zap, Menu, X, Phone, ArrowRight } from "lucide-react";
import "./Navbar.css";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Products", href: "/products", route: true },
  { name: "Book Service", href: "/book-service", route: true },
  { name: "AMC", href: "#amc" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

const BUSINESS_PHONE = "+910000000000";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const location = useLocation();
  const navigate = useNavigate();
  const scrollTimer = useRef(null);

  const getHeaderOffset = useCallback(() => {
    return document.querySelector(".navbar")?.offsetHeight || 82;
  }, []);

  // Reliable section scrolling
  const scrollToSection = useCallback((sectionId) => {
    if (scrollTimer.current) {
      clearTimeout(scrollTimer.current);
    }

    const scroll = () => {
      const section = document.getElementById(sectionId);

      if (!section) return false;

      const top =
        window.scrollY +
        section.getBoundingClientRect().top -
        getHeaderOffset() -
        12;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: "smooth",
      });

      return true;
    };

    // Retry briefly in case the page is still rendering.
    if (!scroll()) {
      let attempts = 0;

      const retry = () => {
        attempts += 1;

        if (!scroll() && attempts < 15) {
          scrollTimer.current = setTimeout(retry, 100);
        }
      };

      scrollTimer.current = setTimeout(retry, 100);
    }
  }, [getHeaderOffset]);

  // Navigate to a homepage section from any route
  const goToSection = useCallback((sectionId) => {
    setMenuOpen(false);

    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`);
      return;
    }

    window.history.replaceState(null, "", `/#${sectionId}`);
    scrollToSection(sectionId);
  }, [location.pathname, navigate, scrollToSection]);

  // Handle navigation after arriving from another page
  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection("");
      return;
    }

    if (!location.hash) return;

    const sectionId = location.hash.slice(1);

    const timer = setTimeout(() => {
      scrollToSection(sectionId);
    }, 150);

    return () => clearTimeout(timer);
  }, [location.pathname, location.hash, scrollToSection]);

  // Detect the active homepage section
  useEffect(() => {
    if (location.pathname !== "/") return;

    const sectionIds = ["home", "services", "amc", "faq", "contact"];

    const updateActiveSection = () => {
      const marker = getHeaderOffset() + 35;
      let current = "home";

      for (const id of sectionIds) {
        const section = document.getElementById(id);

        if (section && section.getBoundingClientRect().top <= marker) {
          current = id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
      ) {
        current = "contact";
      }

      setActiveSection(current);
    };

    let ticking = false;

    const onScroll = () => {
      if (ticking) return;

      ticking = true;

      requestAnimationFrame(() => {
        updateActiveSection();
        ticking = false;
      });
    };

    updateActiveSection();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [location.pathname, getHeaderOffset]);

  useEffect(() => {
    return () => {
      if (scrollTimer.current) {
        clearTimeout(scrollTimer.current);
      }
    };
  }, []);

  const handleLinkClick = (event, link) => {
    event.preventDefault();
    setMenuOpen(false);

    if (link.route) {
      navigate(link.href);
      return;
    }

    goToSection(link.href.slice(1));
  };

  const renderLinks = (mobile = false) =>
    navLinks.map((link) => {
      const sectionId = link.href.startsWith("#")
        ? link.href.slice(1)
        : "";

      const isActive = link.route
        ? location.pathname === link.href
        : location.pathname === "/" &&
          activeSection === sectionId;

      return (
        <a
          key={link.name}
          href={
            link.href.startsWith("#")
              ? `/#${sectionId}`
              : link.href
          }
          className={isActive ? "active" : ""}
          aria-current={isActive ? "page" : undefined}
          onClick={(event) => handleLinkClick(event, link)}
        >
          <span>{link.name}</span>

          {mobile ? (
            <ArrowRight size={16} />
          ) : isActive ? (
            <motion.span
              className="nav-active-line"
              layoutId="activeNav"
              transition={{
                type: "tween",
                duration: 0.22,
                ease: "easeOut",
              }}
            />
          ) : null}
        </a>
      );
    });

  return (
    <header className="navbar">
      <div className="navbar-container">
        <a
          href="/#home"
          className="navbar-brand"
          onClick={(event) => {
            event.preventDefault();
            goToSection("home");
          }}
          aria-label="SNWE Solutions home"
        >
          <div className="brand-icon">
            <Zap size={24} fill="#ff9d27" color="#ff9d27" />
          </div>

          <div className="brand-text">
            <h2>
              SNWE<span>SOLUTIONS</span>
            </h2>
            <p>POWERING YOUR WORLD</p>
          </div>
        </a>

        <nav className="navbar-links" aria-label="Main navigation">
          {renderLinks()}
        </nav>

        <a href={`tel:${BUSINESS_PHONE}`} className="navbar-contact">
          <Phone size={16} />
          <span>Get in Touch</span>
          <ArrowRight size={15} />
        </a>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: "easeInOut" }}
          >
            {renderLinks(true)}

            <a href={`tel:${BUSINESS_PHONE}`} className="mobile-contact">
              <Phone size={17} />
              Contact Us
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
