import "./Footer.css";
import { Link } from "react-router-dom";

import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaPhoneAlt,
  FaMapMarkerAlt
} from "react-icons/fa";

import logo from "../../assets/images/logo.webp";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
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

        <div className="footer-contact">
          <div className="footer-contact-item">
            <FaMapMarkerAlt />
            <span>
              Chowdhary Rd, Ram Das Bhatta, Bistupur,
              Jamshedpur, Jharkhand 831001, India.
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

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} F&H Aligners & Implant
            Dental Clinic. All Rights Reserved.
          </p>

          <div
            className="footer-links"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px 18px",
            }}
          >
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/doctor">Doctors</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/faq">FAQ</Link>

            <Link to="/treatments/dental-implants-jamshedpur">
              Dental Implants
            </Link>
            <Link to="/treatments/clear-aligners-jamshedpur">
              Clear Aligners
            </Link>
            <Link to="/treatments/dental-braces-jamshedpur">
              Dental Braces
            </Link>
            <Link to="/treatments/general-dental-care-jamshedpur">
              General Dental Care
            </Link>
            <Link to="/treatments/full-mouth-rehabilitation-jamshedpur">
              Full Mouth Rehabilitation
            </Link>
            <Link to="/treatments/dental-fillings-jamshedpur">
              Dental Fillings
            </Link>
            <Link to="/treatments/cosmetic-dentistry-jamshedpur">
              Cosmetic Dentistry
            </Link>
            <Link to="/treatments/dental-veneers-jamshedpur">
              Dental Veneers
            </Link>
            <Link to="/treatments/smile-makeover-jamshedpur">
              Smile Makeover
            </Link>
            <Link to="/treatments/teeth-whitening-jamshedpur">
              Teeth Whitening
            </Link>
            <Link to="/treatments/root-canal-treatment-jamshedpur">
              Root Canal Treatment
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;