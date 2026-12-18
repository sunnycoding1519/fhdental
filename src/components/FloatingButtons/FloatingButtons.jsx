
import "./FloatingButtons.css";

import {
  FaWhatsapp,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaArrowUp
} from "react-icons/fa";

import { useEffect, useState } from "react";

function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const directionsLink =
    "https://www.google.com/maps/dir/?api=1&destination=F%26H+Aligners+and+Implant+Dental+Clinic%2C+Chowdhary+Rd%2C+Ram+Das+Bhatta%2C+Bistupur%2C+Jamshedpur%2C+Jharkhand+831001";

  return (
    <>
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919122266733"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn whatsapp"
        aria-label="Chat with F&H Dental Clinic on WhatsApp"
      >
        <FaWhatsapp />
      </a>

      {/* Call Button */}
      <a
        href="tel:+919122266733"
        className="floating-btn call"
        aria-label="Call F&H Dental Clinic"
      >
        <FaPhoneAlt />
      </a>

      {/* Google Maps Directions Button */}
      <a
        href={directionsLink}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn directions"
        aria-label="Get directions to F&H Dental Clinic"
      >
        <FaMapMarkerAlt />
      </a>

      {/* Scroll To Top Button */}
      {showTop && (
        <button
          type="button"
          className="floating-btn top"
          onClick={scrollTop}
          aria-label="Scroll to top"
        >
          <FaArrowUp />
        </button>
      )}
    </>
  );
}

export default FloatingButtons;
