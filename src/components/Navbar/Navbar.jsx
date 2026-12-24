import { useEffect, useState } from "react";
import { NavLink, Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaCalendarCheck,
  FaChevronDown,
} from "react-icons/fa";

import "./Navbar.css";
import logo from "../../assets/images/logooo.webp";

const treatmentGroups = [
  {
    title: "General Dental Care",
    items: [
      { name: "General Dental Check-up", path: "/treatments/general-dental-care-jamshedpur" },
      { name: "Dental Consultation", path: "/treatments/general-dental-care-jamshedpur" },
      { name: "Teeth Cleaning & Polishing", path: "/treatments/general-dental-care-jamshedpur" },
      { name: "Gum Disease Treatment", path: "/treatments/general-dental-care-jamshedpur" },
      { name: "Toothache & Sensitivity Treatment", path: "/treatments/general-dental-care-jamshedpur" },
      { name: "Preventive Dental Care", path: "/treatments/general-dental-care-jamshedpur" },
    ],
  },
  {
    title: "Dental Restoration & Rehabilitation",
    items: [
      { name: "Full Mouth Rehabilitation", path: "/treatments/full-mouth-rehabilitation-jamshedpur" },
      { name: "Dental Fillings", path: "/treatments/dental-fillings-jamshedpur" },
      { name: "Dental Crowns & Bridges", path: "/treatments/full-mouth-rehabilitation-jamshedpur" },
      { name: "Tooth Restoration", path: "/treatments/full-mouth-rehabilitation-jamshedpur" },
      { name: "Dentures", path: "/treatments/dental-implants-jamshedpur" },
      { name: "Tooth Replacement", path: "/treatments/dental-implants-jamshedpur" },
    ],
  },
  {
    title: "Dental Implants",
    items: [
      { name: "Dental Implants", path: "/treatments/dental-implants-jamshedpur" },
      { name: "Single Tooth Implants", path: "/treatments/dental-implants-jamshedpur" },
      { name: "Multiple Dental Implants", path: "/treatments/dental-implants-jamshedpur" },
      { name: "Full Mouth Dental Implants", path: "/treatments/dental-implants-jamshedpur" },
    ],
  },
  {
    title: "Orthodontics & Teeth Alignment",
    items: [
      { name: "Clear Aligners", path: "/treatments/clear-aligners-jamshedpur" },
      { name: "Invisalign", path: "/treatments/clear-aligners-jamshedpur" },
      { name: "Dental Braces", path: "/treatments/dental-braces-jamshedpur" },
      { name: "Teeth Alignment", path: "/treatments/clear-aligners-jamshedpur" },
    ],
  },
  {
    title: "Cosmetic Dentistry",
    items: [
      { name: "Cosmetic Dentistry", path: "/treatments/cosmetic-dentistry-jamshedpur" },
      { name: "Teeth Whitening", path: "/treatments/teeth-whitening-jamshedpur" },
      { name: "Dental Veneers", path: "/treatments/dental-veneers-jamshedpur" },
      { name: "Smile Makeover", path: "/treatments/smile-makeover-jamshedpur" },
      { name: "Smile Designing", path: "/treatments/smile-makeover-jamshedpur" },
    ],
  },
  {
    title: "Root Canal & Tooth Preservation",
    items: [
      { name: "Root Canal Treatment", path: "/treatments/root-canal-treatment-jamshedpur" },
      { name: "Re-root Canal Treatment", path: "/treatments/root-canal-treatment-jamshedpur" },
      { name: "Broken or Chipped Tooth Treatment", path: "/treatments/dental-fillings-jamshedpur" },
    ],
  },
  {
    title: "Oral Surgery & Specialized Care",
    items: [
      { name: "Tooth Extraction", path: "/services" },
      { name: "Wisdom Tooth Removal", path: "/services" },
      { name: "Oral Surgery", path: "/services" },
      { name: "Laser Dentistry", path: "/services" },
      { name: "Pediatric Dental Care", path: "/services" },
    ],
  },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scroll, setScroll] = useState(false);
  const [galleryActive, setGalleryActive] = useState(false);
  const [treatmentOpen, setTreatmentOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const whatsappMessage = encodeURIComponent(
    "Hello, I would like to book a dental appointment at F&H Aligners & Implant Dental Clinic. Please share the available appointment timings."
  );

  const whatsappLink = `https://wa.me/919122266733?text=${whatsappMessage}`;

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY > 40);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (location.pathname === "/" && location.hash === "#gallery") {
      const frame = requestAnimationFrame(() => {
        document.getElementById("gallery")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });

      return () => cancelAnimationFrame(frame);
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    setGalleryActive(false);

    if (location.pathname !== "/") return;

    const gallerySection = document.getElementById("gallery");
    if (!gallerySection) return;

    const observer = new IntersectionObserver(
      ([entry]) => setGalleryActive(entry.isIntersecting),
      {
        rootMargin: "-120px 0px -45% 0px",
        threshold: 0,
      }
    );

    observer.observe(gallerySection);
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setTreatmentOpen(false);
  }, [location.pathname]);

  const closeMenu = () => {
    setMenuOpen(false);
    setTreatmentOpen(false);
  };

  const handleGalleryClick = (event) => {
    event.preventDefault();
    closeMenu();

    if (location.pathname !== "/" || location.hash !== "#gallery") {
      navigate("/#gallery");
    } else {
      document.getElementById("gallery")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      <div
        className={`nav-overlay ${menuOpen ? "show-overlay" : ""}`}
        onClick={closeMenu}
      />

      <header className={`navbar ${scroll ? "scrolled" : ""}`}>
        <div className="container nav-container">
          <Link to="/" className="logo" onClick={closeMenu}>
            <img src={logo} alt="F&H Aligners & Implant Logo" />
            <div className="logo-content">
              <h2>F&amp;H</h2>
              <span>Aligners &amp; Implant</span>
              <small>Dental Clinic</small>
            </div>
          </Link>

          <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>
            <NavLink to="/" end onClick={closeMenu}>
              Home
            </NavLink>

            <NavLink to="/about" onClick={closeMenu}>
              About
            </NavLink>

            <NavLink to="/services" onClick={closeMenu}>
              Services
            </NavLink>

            <div
              className={`treatment-nav ${
                treatmentOpen ? "treatment-open" : ""
              }`}
            >
              <button
                type="button"
                className="treatment-toggle"
                aria-expanded={treatmentOpen}
                onClick={() => setTreatmentOpen(!treatmentOpen)}
              >
                Treatments
                <FaChevronDown />
              </button>

              <div className="treatment-dropdown">
                <div className="treatment-dropdown-header">
                  <span>OUR DENTAL TREATMENTS</span>
                  <h3>Complete Dental Care</h3>
                  <p>Explore our dental treatment categories.</p>
                </div>

                <div className="treatment-grid">
                  {treatmentGroups.map((group) => (
                    <div className="treatment-group" key={group.title}>
                      <h4>{group.title}</h4>

                      {group.items.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          onClick={closeMenu}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>

                <Link
                  to="/services"
                  className="all-treatments-link"
                  onClick={closeMenu}
                >
                  Explore All Services →
                </Link>
              </div>
            </div>

            <NavLink to="/doctor" onClick={closeMenu}>
              Doctors
            </NavLink>

            <NavLink to="/faq" onClick={closeMenu}>
              FAQs
            </NavLink>

            <NavLink to="/blog" onClick={closeMenu}>
              Blog
            </NavLink>

            <a
              href="/#gallery"
              className={galleryActive ? "gallery-active" : ""}
              onClick={handleGalleryClick}
            >
              Gallery
            </a>

            <NavLink to="/contact" onClick={closeMenu}>
              Contact
            </NavLink>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="book-btn mobile-drawer-btn"
              onClick={closeMenu}
            >
              <FaCalendarCheck />
              Book Appointment
            </a>
          </nav>

          <div className="nav-right">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="book-btn desktop-btn"
            >
              <FaCalendarCheck />
              Book Appointment
            </a>

            <button
              className="menu-icon"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export default Navbar;