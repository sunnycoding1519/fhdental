
import { useEffect } from "react";
import { Link } from "react-router-dom";

import {
  FaArrowRight,
  FaTooth,
  FaTeeth,
  FaSmile,
  FaMagic,
} from "react-icons/fa";

import "./Services.css";

/* Hero Image */
import hero from "../../assets/images/Modern Dental Clinic with Blue Chair.png";

/* Category Images */
import category1 from "../../assets/images/gallery/clinic-treatment-room-03.png";
import category2 from "../../assets/images/gallery/clinic-treatment-room-04.png";
import category3 from "../../assets/images/gallery/fh-reception-branding.png";

/* Doctor Images */
import doctor1 from "../../assets/images/doctor1.jpg";
import doctor2 from "../../assets/images/doctor2.jpg";

const SITE_URL = "https://www.fhalignersanddentalclinic.com";

const Services = () => {
  /* =========================================================
     SERVICES PAGE STRUCTURED DATA
  ========================================================== */

  useEffect(() => {
    const schemaId = "fh-services-schema";

    const previousSchema = document.getElementById(schemaId);

    if (previousSchema) {
      previousSchema.remove();
    }

    const schema = document.createElement("script");

    schema.id = schemaId;
    schema.type = "application/ld+json";

    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Dental Treatments at F&H Aligners & Implant Dental Clinic",
      "url": `${SITE_URL}/services`,
      "numberOfItems": 11,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Dental Implants and Tooth Replacement",
          "url": `${SITE_URL}/treatments/dental-implants-jamshedpur`,
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Clear Aligners and Invisalign",
          "url": `${SITE_URL}/treatments/clear-aligners-jamshedpur`,
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Dental Braces and Orthodontics",
          "url": `${SITE_URL}/treatments/dental-braces-jamshedpur`,
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "General Dental Care",
          "url": `${SITE_URL}/treatments/general-dental-care-jamshedpur`,
        },
        {
          "@type": "ListItem",
          "position": 5,
          "name": "Full Mouth Rehabilitation",
          "url": `${SITE_URL}/treatments/full-mouth-rehabilitation-jamshedpur`,
        },
        {
          "@type": "ListItem",
          "position": 6,
          "name": "Dental Fillings",
          "url": `${SITE_URL}/treatments/dental-fillings-jamshedpur`,
        },
        {
          "@type": "ListItem",
          "position": 7,
          "name": "Cosmetic Dentistry",
          "url": `${SITE_URL}/treatments/cosmetic-dentistry-jamshedpur`,
        },
        {
          "@type": "ListItem",
          "position": 8,
          "name": "Dental Veneers",
          "url": `${SITE_URL}/treatments/dental-veneers-jamshedpur`,
        },
        {
          "@type": "ListItem",
          "position": 9,
          "name": "Smile Makeover",
          "url": `${SITE_URL}/treatments/smile-makeover-jamshedpur`,
        },
        {
          "@type": "ListItem",
          "position": 10,
          "name": "Professional Teeth Whitening",
          "url": `${SITE_URL}/treatments/teeth-whitening-jamshedpur`,
        },
        {
          "@type": "ListItem",
          "position": 11,
          "name": "Root Canal Treatment",
          "url": `${SITE_URL}/treatments/root-canal-treatment-jamshedpur`,
        },
      ],
    });

    document.head.appendChild(schema);

    return () => {
      const existingSchema = document.getElementById(schemaId);

      if (existingSchema) {
        existingSchema.remove();
      }
    };
  }, []);

  return (
    <main className="services-page">

      {/* =========================================================
          SERVICES HERO
      ========================================================== */}

      <section
        className="services-hero"
        aria-labelledby="services-heading"
        style={{
          backgroundImage: `url(${hero})`,
        }}
      >
        <div className="services-overlay"></div>
        <div className="services-fade"></div>

        <div className="container">
          <div className="services-content">

            <span className="services-tag">
              F&H ALIGNERS &amp; IMPLANT DENTAL CLINIC
            </span>

            <h1 id="services-heading">
              Dental Services in
              <br />
              <span>Jamshedpur</span>
            </h1>

            <p>
              Explore personalized dental treatments at F&amp;H
              Aligners &amp; Implant Dental Clinic in Bistupur,
              Jamshedpur. Our services include dental implants,
              tooth replacement, clear aligners, Invisalign,
              braces, dental veneers, teeth whitening, smile
              makeovers, cosmetic dentistry and preventive
              dental care. Our team discusses suitable treatment
              options according to your individual dental needs.
            </p>

            <div className="services-buttons">

              <Link
                to="/contact"
                className="services-btn primary-service-btn"
                aria-label="Book a dental appointment at F&H Dental Clinic"
              >
                Book Appointment
                <FaArrowRight />
              </Link>

              <Link
                to="/doctor"
                className="services-btn secondary-service-btn"
              >
                Meet Our Doctors
              </Link>

            </div>

            <div className="services-stats">

              <div>
                <h3>5000+</h3>
                <span>Happy Smiles</span>
              </div>

              <div>
                <h3>15+</h3>
                <span>Years Experience</span>
              </div>

              <div>
                <h3>5.0★</h3>
                <span>Google Rating</span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================================
          SERVICE CATEGORIES
      ========================================================== */}

      <section
        className="service-categories"
        aria-labelledby="categories-heading"
      >
        <div className="container">

          <div className="section-title">

            <span className="section-tag">
              OUR DENTAL SERVICES
            </span>

            <h2 id="categories-heading">
              Comprehensive Dental Care
              <span> in Jamshedpur</span>
            </h2>

            <p>
              From replacing missing teeth and correcting dental
              alignment to improving smile aesthetics and maintaining
              oral health, our dental treatments are planned around
              individual needs. We also focus on preventive dental
              care, clear communication and patient comfort.
            </p>

          </div>

          <div className="category-grid">

            {/* RESTORE */}

            <article className="category-card">

              <div className="category-image">
                <img
                  src={category1}
                  alt="Dental treatment room at F&H Dental Clinic for implant and restorative dental care"
                  loading="lazy"
                />
              </div>

              <div className="category-content">

                <span>Restore &amp; Replace</span>

                <h3>
                  Dental Implants, Tooth Replacement,
                  Crowns &amp; Bridges
                </h3>

                <p>
                  Explore dental implant and restorative dentistry
                  options for missing or damaged teeth. Treatment
                  planning considers oral health, function and
                  individual dental requirements.
                </p>

                <a
                  href="#restore"
                  aria-label="Explore dental implant and restorative treatments"
                >
                  Explore Treatment
                  <FaArrowRight />
                </a>

              </div>
            </article>

            {/* ALIGN */}

            <article className="category-card">

              <div className="category-image">
                <img
                  src={category2}
                  alt="Dental treatment room at F&H Dental Clinic for clear aligners and orthodontic treatment"
                  loading="lazy"
                />
              </div>

              <div className="category-content">

                <span>Straighten &amp; Align</span>

                <h3>Clear Aligners &amp; Dental Braces</h3>

                <p>
                  Explore orthodontic options for improving tooth
                  alignment, spacing and selected bite concerns
                  through individualized treatment planning.
                </p>

                <a
                  href="#align"
                  aria-label="Explore clear aligners and braces treatments"
                >
                  Explore Treatment
                  <FaArrowRight />
                </a>

              </div>
            </article>

            {/* SMILE */}

            <article className="category-card">

              <div className="category-image">
                <img
                  src={category3}
                  alt="F&H Aligners and Implant Dental Clinic reception in Bistupur, Jamshedpur"
                  loading="lazy"
                />
              </div>

              <div className="category-content">

                <span>Enhance Your Smile</span>

                <h3>
                  Smile Makeovers, Teeth Whitening &amp; Veneers
                </h3>

                <p>
                  Explore cosmetic dentistry options such as dental
                  veneers, professional teeth whitening and smile
                  designing to improve the appearance of your smile.
                </p>

                <a
                  href="#smile"
                  aria-label="Explore cosmetic dental treatments"
                >
                  Explore Treatment
                  <FaArrowRight />
                </a>

              </div>
            </article>

          </div>
        </div>
      </section>

      {/* =========================================================
          RESTORE & REPLACE
      ========================================================== */}

      <section
        className="service-detail-section"
        id="restore"
        aria-labelledby="restore-heading"
      >
        <div className="container detail-grid">

          <div className="detail-left">

            <span className="section-tag">
              RESTORE &amp; REPLACE
            </span>

            <h2 id="restore-heading">
              Dental Implants &
              <br />
              Tooth Replacement
            </h2>

            <p>
              Looking for dental implants in Jamshedpur? Dental
              implants are a fixed tooth replacement option for
              suitable patients with missing teeth. At F&amp;H
              Aligners &amp; Implant Dental Clinic in Bistupur,
              treatment planning considers oral health, bone
              condition and individual dental requirements.
            </p>

            <p>
              Patients can also enquire about single-tooth
              implants, full-mouth rehabilitation and other
              restorative dentistry options following a dental
              examination.
            </p>

          </div>

          <div className="detail-right">

            <article className="detail-card">

              <FaTooth />

              <h3>Dental Implants</h3>

              <p>
                Implant-based tooth replacement for suitable
                patients who have one or more missing teeth.
              </p>

              <Link to="/treatments/dental-implants-jamshedpur">
                Learn More
              </Link>

            </article>

            <article className="detail-card">

              <FaTooth />

              <h3>Full Mouth Rehabilitation</h3>

              <p>
                Comprehensive restorative treatment planning
                for severely worn, damaged or compromised teeth.
              </p>

              <Link to="/treatments/full-mouth-rehabilitation-jamshedpur">
                Learn More
              </Link>

            </article>

            <article className="detail-card">

              <FaTooth />

              <h3>Dental Fillings</h3>

              <p>
                Composite and tooth-coloured filling options
                for restoring teeth affected by cavities and
                minor damage.
              </p>

              <Link to="/treatments/dental-fillings-jamshedpur">
                Learn More
              </Link>

            </article>

            <article className="detail-card">

              <FaTooth />

              <h3>Crowns &amp; Bridges</h3>

              <p>
                Dental restorations designed to improve
                tooth strength, function and appearance.
              </p>

              <Link to="/contact">
                Enquire About Treatment
              </Link>

            </article>

          </div>
        </div>
      </section>

      {/* =========================================================
          STRAIGHTEN & ALIGN
      ========================================================== */}

      <section
        className="service-detail-section gray-bg"
        id="align"
        aria-labelledby="align-heading"
      >
        <div className="container detail-grid reverse-grid">

          <div className="detail-right">

            <article className="detail-card">

              <FaTeeth />

              <h3>Clear Aligners &amp; Invisalign</h3>

              <p>
                Discreet orthodontic treatment designed to
                gradually improve tooth alignment. Ask about
                Invisalign and other clear aligner treatment options.
              </p>

              <Link to="/treatments/clear-aligners-jamshedpur">
                Learn More
              </Link>

            </article>

            <article className="detail-card">

              <FaTeeth />

              <h3>Dental Braces</h3>

              <p>
                Orthodontic treatment options for correcting
                crowding, spacing and selected bite-related concerns.
              </p>

              <Link to="/treatments/dental-braces-jamshedpur">
                Learn More
              </Link>

            </article>

          </div>

          <div className="detail-left">

            <span className="section-tag">
              STRAIGHTEN &amp; ALIGN
            </span>

            <h2 id="align-heading">
              Clear Aligners &
              <br />
              Dental Braces in Jamshedpur
            </h2>

            <p>
              Correct crowding, spacing and selected bite concerns
              through personalized orthodontic treatment. Clear
              aligners and dental braces are planned according
              to each patient's individual dental needs.
            </p>

            <p>
              A dental consultation helps determine which
              orthodontic option may be suitable for your teeth
              and treatment goals.
            </p>

          </div>

        </div>
      </section>

      {/* =========================================================
          SMILE MAKEOVER & COSMETIC DENTISTRY
      ========================================================== */}

      <section
        className="service-detail-section"
        id="smile"
        aria-labelledby="smile-heading"
      >
        <div className="container detail-grid">

          <div className="detail-left">

            <span className="section-tag">
              COSMETIC DENTISTRY
            </span>

            <h2 id="smile-heading">
              Dental Veneers, Smile Designing &
              <br />
              Cosmetic Dentistry
            </h2>

            <p>
              Looking for dental veneers in Jamshedpur or cosmetic
              dentistry options? Dental veneers may help improve
              the appearance of selected teeth by addressing
              concerns related to colour, shape and appearance.
              The suitability of veneers, including porcelain
              veneers, depends on an individual dental assessment.
            </p>

            <p>
              Smile designing and smile makeover treatment
              planning are based on each patient's dental
              condition, preferences and smile goals.
            </p>

          </div>

          <div className="detail-right three-card">

            <article className="detail-card">

              <FaMagic />

              <h3>Smile Makeover</h3>

              <p>
                Personalized cosmetic treatment planning for
                a balanced and natural-looking smile.
              </p>

              <Link to="/treatments/smile-makeover-jamshedpur">
                Learn More
              </Link>

            </article>

            <article className="detail-card">

              <FaSmile />

              <h3>Teeth Whitening</h3>

              <p>
                Professional teeth whitening options for
                improving the appearance of discoloured teeth.
              </p>

              <Link to="/treatments/teeth-whitening-jamshedpur">
                Learn More
              </Link>

            </article>

            <article className="detail-card">

              <FaMagic />

              <h3>Dental Veneers</h3>

              <p>
                Veneer treatment options for improving the
                appearance of selected teeth, subject to
                clinical suitability.
              </p>

              <Link to="/treatments/dental-veneers-jamshedpur">
                Learn More
              </Link>

            </article>

          </div>
        </div>
      </section>

      {/* =========================================================
          PATIENT-CENTRED DENTAL CARE
      ========================================================== */}

      <section
        className="service-detail-section gray-bg"
        id="comfortable-dental-care"
        aria-labelledby="comfort-heading"
      >
        <div className="container detail-grid">

          <div className="detail-left">

            <span className="section-tag">
              PATIENT-CENTRED DENTAL CARE
            </span>

            <h2 id="comfort-heading">
              Patient-Centred &
              <br />
              Comfortable Dental Care
            </h2>

            <p>
              Dental care should begin with understanding each
              patient's concerns and treatment needs. Our approach
              focuses on explaining procedures, discussing patient
              comfort and considering appropriate pain-management
              options where clinically suitable.
            </p>

            <p>
              The aim is to make dental visits more comfortable
              through clear communication, individual treatment
              planning and appropriate clinical care.
            </p>

            <Link to="/treatments/root-canal-treatment-jamshedpur">
              Learn About Root Canal Treatment
            </Link>

          </div>

          <div className="detail-right">

            <article className="detail-card">

              <FaSmile />

              <h3>Comfort-Focused Care</h3>

              <p>
                Discuss dental anxiety, treatment concerns
                and comfort options with the dental team.
              </p>

            </article>

            <article className="detail-card">

              <FaTooth />

              <h3>Preventive Dental Care</h3>

              <p>
                Regular dental examinations and professional
                cleaning can help maintain oral health and
                identify dental concerns early.
              </p>

              <Link to="/treatments/general-dental-care-jamshedpur">
                Learn More
              </Link>

            </article>

          </div>
        </div>
      </section>

      {/* =========================================================
          PREMIUM MARQUEE
      ========================================================== */}

      <section
        className="service-marquee"
        aria-label="F&H Dental Clinic services and approach"
      >
        <div className="marquee">

          <div className="marquee-track">

            <span>Experienced Clinical Team</span>
            <span>Modern Dental Technology</span>
            <span>Personalized Treatment Planning</span>
            <span>Digital Dentistry</span>
            <span>Cosmetic Dentistry</span>
            <span>Patient-Centred Dental Care</span>

            <span>Experienced Clinical Team</span>
            <span>Modern Dental Technology</span>
            <span>Personalized Treatment Planning</span>
            <span>Digital Dentistry</span>
            <span>Cosmetic Dentistry</span>
            <span>Patient-Centred Dental Care</span>

          </div>
        </div>
      </section>

      {/* =========================================================
          DOCTORS / SPECIALISTS
      ========================================================== */}

      <section
        className="doctor-section"
        aria-labelledby="specialists-heading"
      >
        <div className="container">

          <div className="doctor-heading">

            <span className="section-tag">
              OUR SPECIALISTS
            </span>

            <h2
              id="specialists-heading"
              className="specialists-title"
            >
              Meet Your Dental Specialists
            </h2>

            <p>
              Meet the dental specialists providing implant,
              Invisalign, orthodontic and cosmetic dentistry
              consultations at F&amp;H Dental Clinic in Jamshedpur.
            </p>

          </div>

          {/* DOCTOR 1 - DR. FIDA */}

          <div className="doctor-row reverse">

            <div className="doctor-image-wrapper">

              <div className="doctor-image-bg-glow"></div>

              <div className="doctor-image">

                <img
                  src={doctor2}
                  alt="Dr. Fida, Invisalign Provider and Cosmetic Dentistry at F&H Dental Clinic in Jamshedpur"
                  loading="lazy"
                />

                <div className="doctor-image-overlay"></div>

              </div>
            </div>

            <div className="doctor-content">

              <span className="specialty-badge">
                Invisalign Provider
              </span>

              <h3>Dr. Fida</h3>

              <h4>
                Invisalign Provider &amp; Cosmetic Dentistry
              </h4>

              <p>
                Dr. Fida focuses on Invisalign treatment and
                cosmetic dentistry, helping patients explore
                options to improve dental alignment and the
                appearance of their smiles.
              </p>

              <p>
                Her approach centers on understanding each
                patient's smile goals, discussing suitable
                treatment options and planning care with
                attention to both dental health and aesthetics.
              </p>

              <Link to="/doctor" className="doctor-btn">
                <span>View Profile</span>
                <FaArrowRight />
              </Link>

            </div>
          </div>

          {/* DOCTOR 2 - DR. HAZRA */}

          <div className="doctor-row">

            <div className="doctor-image-wrapper">

              <div className="doctor-image-bg-glow"></div>

              <div className="doctor-image">

                <img
                  src={doctor1}
                  alt="Dr. Hazra, Implantologist at F&H Aligners and Implant Dental Clinic in Jamshedpur"
                  loading="lazy"
                />

                <div className="doctor-image-overlay"></div>

              </div>
            </div>

            <div className="doctor-content">

              <span className="specialty-badge">
                Implantologist
              </span>

              <h3>Dr. Hazra</h3>

              <h4>Implant Dentistry</h4>

              <p>
                Dr. Hazra is an implantologist focused on dental
                implant treatment and tooth replacement, with
                over <strong>10 years of experience</strong> in
                dental implant surgical placement and restoration.
                He helps patients understand implant-based options
                for addressing missing teeth and restoring
                everyday oral function.
              </p>

              <Link to="/doctor" className="doctor-btn">
                <span>View Profile</span>
                <FaArrowRight />
              </Link>

            </div>
          </div>

          <div className="doctor-heading doctor-more-link">

            <Link to="/doctor" className="doctor-btn">
              Meet All Our Doctors
              <FaArrowRight />
            </Link>

          </div>

        </div>
      </section>

      {/* =========================================================
          ADDITIONAL TREATMENTS
      ========================================================== */}

      <section
        className="additional-section"
        aria-labelledby="additional-heading"
      >
        <div className="container">

          <div className="additional-heading">

            <span className="section-tag">
              MORE DENTAL TREATMENTS
            </span>

            <h2 id="additional-heading">
              Additional Dental Treatments
              <br />
              Offered at F&amp;H Dental
            </h2>

            <p>
              Along with orthodontic, implant and cosmetic
              treatments, explore general and preventive dental
              care options, including routine check-ups, dental
              cleaning, fillings and selected restorative procedures.
            </p>

          </div>

          <div className="additional-grid">

            <Link
              to="/treatments/general-dental-care-jamshedpur"
              className="additional-card"
            >
              <FaTooth />
              <h4>General Dental Check-up</h4>
            </Link>

            <Link
              to="/treatments/root-canal-treatment-jamshedpur"
              className="additional-card"
            >
              <FaTooth />
              <h4>Root Canal Treatment</h4>
            </Link>

            <Link
              to="/treatments/dental-fillings-jamshedpur"
              className="additional-card"
            >
              <FaTooth />
              <h4>Dental Fillings</h4>
            </Link>

            <Link
              to="/treatments/dental-fillings-jamshedpur"
              className="additional-card"
            >
              <FaTooth />
              <h4>Composite Fillings</h4>
            </Link>

            <Link
              to="/treatments/general-dental-care-jamshedpur"
              className="additional-card"
            >
              <FaTooth />
              <h4>Dental Cleaning</h4>
            </Link>

            <Link
              to="/treatments/general-dental-care-jamshedpur"
              className="additional-card"
            >
              <FaTooth />
              <h4>Preventive Dental Care</h4>
            </Link>

          </div>
        </div>
      </section>

      {/* =========================================================
          PREMIUM CTA
      ========================================================== */}

      <section
        className="services-cta"
        aria-labelledby="cta-heading"
      >
        <div className="container">

          <div className="cta-wrapper">

            <div className="cta-left">

              <span className="section-tag">
                BOOK YOUR VISIT
              </span>

              <h2 id="cta-heading">
                Ready to Transform
                <br />
                Your Smile?
              </h2>

              <p>
                Whether you need a routine dental check-up,
                clear aligners, tooth replacement, teeth whitening
                or a smile makeover, our team is here to discuss
                personalized dental care options in Jamshedpur.
              </p>

              <div className="cta-buttons">

                <Link
                  to="/contact"
                  className="cta-primary-btn"
                >
                  Book Appointment
                  <FaArrowRight />
                </Link>

                <a
                  href="tel:+919122266733"
                  className="cta-secondary-btn"
                >
                  Call Now
                </a>

              </div>
            </div>

            <div className="cta-right">

              <div className="contact-card">

                <h3>Visit Our Clinic</h3>

                <p>
                  F&amp;H Aligners &amp; Implant Dental Clinic
                </p>

                <span>
                  Chowdhary Rd, Ram Das Bhatta, Bistupur,
                  Jamshedpur, Jharkhand 831001
                </span>

                <span>
                  +91 91222 66733
                </span>

                <span>
                  Monday – Saturday: 10 AM – 8 PM
                </span>

                <span>
                  Sunday: 11 AM – 6 PM
                </span>

                <a
                  href="https://maps.app.goo.gl/BM2AaqicsUFF4cAu6"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                  <FaArrowRight />
                </a>

                <a
                  href="https://wa.me/919122266733?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20dental%20treatments."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Enquire on WhatsApp
                  <FaArrowRight />
                </a>

              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default Services;
