
import "./Contact.css";

import heroImage from "../../assets/images/gallery/fh-reception-branding.png";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaArrowRight,
  FaTooth,
  FaWhatsapp,
} from "react-icons/fa";

function Contact() {
  const whatsappNumber = "919122266733";

  const whatsappMessage = encodeURIComponent(
    "Hello, I would like to enquire about booking a dental appointment at F&H Aligners & Implant Dental Clinic. Please share the available appointment timings."
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <>
      {/* CONTACT HERO */}

      <section
        className="contact-hero"
        style={{ backgroundImage: `url(${heroImage})` }}
        aria-labelledby="contact-hero-heading"
      >
        <div className="contact-hero-overlay"></div>
        <div className="contact-hero-glow"></div>

        <div className="contact-hero-content">
          <span className="contact-eyebrow">
            A BRANCH OF Dr. HAZRA's DENTAL WELLNESS CLINIC
          </span>

          <h1 id="contact-hero-heading">
            Let's Begin Your
            <br />
            <span>Smile Journey</span>
          </h1>

          <p>
            Thoughtful dental care starts with a conversation.
            Connect with our team to discuss your dental needs.
          </p>

          <nav className="contact-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <FaArrowRight aria-hidden="true" />
            <strong aria-current="page">Contact Us</strong>
          </nav>
        </div>

        <div className="contact-hero-bottom">
          <span>F&H ALIGNERS & IMPLANT DENTAL CLINIC</span>
          <span>JAMSHEDPUR, INDIA</span>
        </div>
      </section>

      {/* CONTACT SECTION */}

      <section className="contact-section" id="contact">
        <div className="container">

          <div className="contact-heading">
            <span className="contact-section-label">
              WE ARE HERE FOR YOU
            </span>

            <h2>
              Your Next Step
              <br />
              <span>Starts Here</span>
            </h2>

            <p>
              Have a question or considering a dental treatment?
              Connect directly with our team on WhatsApp.
            </p>
          </div>

          <div className="contact-main-grid">

            {/* LEFT: CLINIC INFORMATION */}

            <div className="contact-details-column">

              <div className="contact-intro-card">
                <div className="contact-intro-icon">
                  <FaTooth />
                </div>

                <span>CONNECT WITH F&H</span>

                <h3>
                  A little conversation
                  can make a difference.
                </h3>

                <p>
                  Our team is available to help you with appointment
                  enquiries and information about our dental services.
                </p>
              </div>

              <div className="contact-glass-info">

                {/* CLINIC ADDRESS */}

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <FaMapMarkerAlt />
                  </div>

                  <div>
                    <span>VISIT OUR CLINIC</span>
                    <h4>Our Location</h4>

                    <address>
                      Chowdhary Rd, Ram Das Bhatta,
                      Bistupur, Jamshedpur,
                      Jharkhand 831001, India
                    </address>

                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=F%26H+Aligners+and+Implant+Dental+Clinic%2C+Chowdhary+Rd%2C+Ram+Das+Bhatta%2C+Bistupur%2C+Jamshedpur%2C+Jharkhand+831001"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Get directions to F&H Dental Clinic"
                    >
                      Get Directions <FaArrowRight />
                    </a>
                  </div>
                </div>

                <div className="contact-info-divider"></div>

                {/* PHONE NUMBER */}

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <FaPhoneAlt />
                  </div>

                  <div>
                    <span>CALL US</span>
                    <h4>Speak With Our Team</h4>

                    <a href="tel:+919122266733">
                      +91 91222 66733
                    </a>
                  </div>
                </div>

                <div className="contact-info-divider"></div>

                {/* EMAIL ADDRESS */}

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <FaEnvelope />
                  </div>

                  <div>
                    <span>EMAIL US</span>
                    <h4>Send an Enquiry</h4>

                    <a href="mailto:fhalignersandimplant@gmail.com">
                      fhalignersandimplant@gmail.com
                    </a>
                  </div>
                </div>

                <div className="contact-info-divider"></div>

                {/* CLINIC SCHEDULE */}

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <FaClock />
                  </div>

                  <div>
                    <span>CLINIC SCHEDULE</span>
                    <h4>Opening Information</h4>

                    <p>Monday – Saturday: 10 AM – 8 PM</p>
                    <p>Sunday: 11 AM – 6 PM</p>

                    <p className="contact-hours-note">
                      Please contact our team to confirm appointment availability
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT: WHATSAPP ENQUIRY PANEL */}

            <div className="contact-form-panel whatsapp-contact-panel">

              <div className="contact-form-heading">
                <span>WHATSAPP APPOINTMENT ENQUIRY</span>

                <h3>
                  Let's Talk About
                  <br />
                  Your Smile
                </h3>

                <p>
                  Skip the forms. Connect directly with our team
                  on WhatsApp to discuss appointments and treatments.
                </p>
              </div>

              <div className="whatsapp-contact-content">

                <div className="whatsapp-contact-icon">
                  <FaWhatsapp />
                </div>

                <h4>Chat With Our Team</h4>

                <p>
                  Start a conversation with F&H Aligners & Implant
                  Dental Clinic. Our team can help you with
                  appointment enquiries and treatment information.
                </p>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-submit-btn whatsapp-submit-btn"
                  aria-label="Chat with F&H Dental Clinic on WhatsApp"
                >
                  <FaWhatsapp />
                  Chat on WhatsApp
                  <FaArrowRight />
                </a>

                <span className="whatsapp-contact-note">
                  Direct WhatsApp appointment enquiry
                </span>

              </div>
            </div>

          </div>

          {/* GOOGLE MAP */}

          <div className="contact-map-section">

            <div className="contact-map-heading">
              <span>FIND US</span>
              <h3>Visit Our Clinic</h3>
            </div>

            <div className="contact-map-box">
              <iframe
                title="Map showing F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur"
                src="https://www.google.com/maps?q=F%26H+Aligners+and+Implant+Dental+Clinic%2C+Chowdhary+Rd%2C+Ram+Das+Bhatta%2C+Bistupur%2C+Jamshedpur%2C+Jharkhand+831001&output=embed"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}

export default Contact;
