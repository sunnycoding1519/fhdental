
import "./Footer.css";
import { Link } from "react-router-dom";

import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaPhoneAlt,
  FaMapMarkerAlt
} from "react-icons/fa";

import logo from "../../assets/images/logo.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        {/* Footer Top */}
        <div className="footer-top">

          <div className="footer-logo">
            <Link to="/" aria-label="F&H Dental Clinic Home">
              <img
                src={logo}
                alt="F&H Aligners & Implant Dental Clinic"
              />
            </Link>

            <p>
              Dental care, Clear Aligners and Dental Implants
              for Confident, Healthy Smiles in Jamshedpur.
            </p>
          </div>

          {/* Social Links */}
          <div className="footer-social">
            <span>Follow us at</span>

            <a
              href="https://www.instagram.com/fhalignersandimplant/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow F&H Dental Clinic on Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=61591647386376"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow F&H Dental Clinic on Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.youtube.com/@fhalignersandimplantdentalclin"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Subscribe to F&H Dental Clinic on YouTube"
            >
              <FaYoutube />
            </a>
          </div>

        </div>

        <div className="footer-line"></div>

        {/* Footer Contact Details */}
        <div className="footer-contact">

          <div className="footer-contact-item">
            <FaMapMarkerAlt />
            <span>
              Chowdhary Rd, Ram Das Bhatta, Bistupur,
              Jamshedpur, Jharkhand 831001
            </span>
          </div>

          <a
            href="tel:+919122266733"
            className="footer-contact-item"
          >
            <FaPhoneAlt />
            <span>+91 91222 66733</span>
          </a>

        </div>

        <div className="footer-line"></div>

        {/* Footer Bottom */}
        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} F&H Aligners & Implant
            Dental Clinic. All Rights Reserved.
          </p>

          <div className="footer-links">
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/doctor">Doctors</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/faq">FAQ</Link>
          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;