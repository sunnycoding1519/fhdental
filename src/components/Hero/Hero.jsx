
import {
  FaArrowRight,
  FaPhoneAlt,
  FaChevronDown,
  FaTooth,
  FaSmile,
  FaTeeth,
  FaMagic,
  FaClinicMedical,
  FaStar,
  FaQuoteLeft,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import "./Hero.css";

const heroImage = "/hero-home.webp";
import doctor2 from "../../assets/images/doctor2.webp";
import directorImage from "../../assets/images/doctor2.webp";

import ClinicGallery from "../ClinicGallery/ClinicGallery";

function Hero() {
  const whatsappLink =
    "https://wa.me/919122266733?text=Hello%2C%20I%20would%20like%20to%20book%20a%20dental%20appointment%20at%20F%26H%20Aligners%20%26%20Implant%20Dental%20Clinic.";

  const patientReviews = [
    {
      name: "Prakriti Kumari",
      initials: "PK",
      date: "A month ago",
      review:
        "One of the best dental clinics in Jamshedpur. Professional doctors, well-maintained interiors, and excellent patient care.",
    },
    {
      name: "R Sagar Jha",
      initials: "RS",
      date: "2 days ago",
      review: "Really best dentists of the town.",
    },
    {
      name: "Tanisha Thapa",
      initials: "TT",
      date: "2 days ago",
      review:
        "Best Dental Clinic Of Jamshedpur. I really liked the entire treatment.",
    },
    {
      name: "Teddy Pathak",
      initials: "TP",
      date: "A week ago",
      review:
        "Had a good experience at the clinic. The doctors explained the treatment clearly, and the staff were polite and helpful. The overall experience was comfortable and professional.",
    },
    {
      name: "Rithvik Sharma",
      initials: "RS",
      date: "A week ago",
      review:
        "The doctors are polite and explain the procedure of treatment nicely. As well as the staffs are coordinating. Must Recommend!",
    },
    {
      name: "Nikhil Kongari",
      initials: "NK",
      date: "A week ago",
      review:
        "Digitally equipped, you know the smile before even the treatment starts.",
    },
    {
      name: "Kshitiz",
      initials: "K",
      date: "4 months ago",
      review:
        "I had a great experience with both my tooth extraction and Invisalign treatment here. Both ma’am and sir are extremely friendly, kind, and genuinely caring towards their patients. They made sure I was comfortable throughout the treatment…",
    },
  ];

  return (
    <>
      {/* =========================================================
          HERO SECTION
      ========================================================== */}

      <section
        className="hero"
        aria-labelledby="hero-heading"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="hero-overlay"></div>

        <div className="container hero-content">
          <motion.span
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            F&H ALIGNERS & IMPLANT DENTAL CLINIC
          </motion.span>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Best Dental Clinic in Jamshedpur
            <br />
            for <span>Confident Smiles.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
          Looking for a dentist in Jamshedpur? Visit F&H Dental Clinic in Bistupur for implants, Invisalign, clear aligners, braces and cosmetic dentistry.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn primary-btn"
              aria-label="Book a dental appointment at F&H Dental Clinic"
            >
              Book Appointment
              <FaArrowRight />
            </a>

            <a
              href="tel:+919122266733"
              className="hero-btn secondary-btn"
              aria-label="Call F&H Dental Clinic"
            >
              <FaPhoneAlt />
              Call Now
            </a>
          </motion.div>

          <motion.div
            className="hero-bottom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <span>Scroll Down</span>
            <FaChevronDown />
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          WHY CHOOSE F&H
      ========================================================== */}

      <section
        className="why-section"
        aria-labelledby="why-heading"
      >
        <div className="container why-container">
          <div className="why-left">
            <span className="section-tag">
              WHY CHOOSE F&H
            </span>

            <h2 id="why-heading">
              Why Choose
              <br />
              <span>F&H Dental Clinic?</span>
            </h2>

            <p>
              What makes F&H different is our focus on the individual
              behind every smile. We bring aligner treatment, implant
              dentistry and comprehensive dental care together, with
              treatment discussions shaped around each patient's
              needs and goals.
            </p>

            <p>
              Whether you are exploring Invisalign or other clear
              aligners, replacing missing teeth with dental implants,
              or seeking preventive, restorative or cosmetic care,
              our team helps you understand the available options
              before you decide on treatment.
            </p>

            <p>
              We value clear communication, personalized planning
              and continuity of care—from your first consultation
              through follow-up visits.
            </p>
          </div>

          <div className="why-right">
            <div className="why-card">
              <div className="why-number">01</div>

              <h3>Focused Dental Expertise</h3>

              <p>
                Dedicated clinical profiles for implant dentistry,
                Invisalign and cosmetic dentistry help patients
                understand who may guide their care.
              </p>
            </div>

            <div className="why-card active-card">
              <div className="why-number">02</div>

              <h3>Care Built Around You</h3>

              <p>
                We take time to understand your concerns, explain
                suitable options and shape recommendations around
                your dental needs.
              </p>
            </div>

            <div className="why-card active-card">
              <div className="why-number">03</div>

              <h3>Modern Treatment Options</h3>

              <p>
                Explore contemporary clear aligner solutions,
                implant dentistry and cosmetic treatments in
                one clinic.
              </p>
            </div>

            <div className="why-card">
              <div className="why-number">04</div>

              <h3>Comprehensive Dental Care</h3>

              <p>
                From smile alignment and permanent tooth replacement
                to general, restorative and cosmetic care, multiple
                needs can be discussed with one dental team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          DENTAL TREATMENTS
      ========================================================== */}

      <section
        className="treatments-section"
        aria-labelledby="treatments-heading"
      >
        <div className="container">
          <div className="treatments-heading">
            <span className="section-tag">
              OUR DENTAL SERVICES
            </span>

            <h2 id="treatments-heading">
              Dental
              <span> Treatments & Services</span>
            </h2>

            <p>
              Explore personalized dental treatments at F&H
              Aligners & Implant Dental Clinic in Bistupur,
              Jamshedpur. Our team provides treatment options for
              smile correction, permanent tooth replacement,
              oral health and cosmetic dental care.
            </p>
          </div>

          <div
            className="aligner-intro"
            aria-labelledby="aligner-intro-heading"
          >
            <h3 id="aligner-intro-heading">
              Invisalign &amp; Clear Aligner Treatment
            </h3>

            <p>
              Clear aligners are transparent, removable trays
              planned to move teeth gradually towards improved
              alignment. Invisalign is a clear aligner treatment
              option that may help address selected spacing,
              crowding and bite concerns. Because every smile is
              different, treatment begins with a dental assessment
              to understand your needs and determine whether
              aligners are suitable. The trays can be removed for
              meals, brushing and flossing, while regular reviews
              help your dentist monitor progress. At F&amp;H
              Aligners &amp; Implant Dental Clinic, we focus on
              explaining your options and planning care around
              your smile goals.
            </p>
          </div>

          {/* PATIENT COMFORT / DENTAL CARE */}

          <div className="aligner-intro">
            <h3>Comfort-Focused Dental Care</h3>

            <p>
              We understand that some patients feel anxious about
              dental procedures. Our approach focuses on patient
              comfort, clear communication and appropriate
              pain-management options according to the treatment
              required. If you are looking for comfortable dental care
              in Jamshedpur, a consultation can help you understand
              the available procedures and ways to make your
              dental experience more comfortable.
            </p>
          </div>

          <div className="treatments-grid">
            {/* CLEAR ALIGNERS */}

            <article className="treatment-card">
              <div className="treatment-icon">
                <FaSmile />
              </div>

              <h3>Invisalign &amp; Clear Aligners</h3>

              <p>
                Discreet orthodontic treatment designed to
                gradually improve tooth alignment and create
                a confident smile.
              </p>

              <Link
                to="/treatments/clear-aligners-jamshedpur"
                aria-label="Learn more about clear aligners"
              >
                Learn More
                <FaArrowRight />
              </Link>
            </article>

            {/* DENTAL IMPLANTS */}

            <article className="treatment-card active-treatment">
              <div className="treatment-icon">
                <FaTooth />
              </div>

              <h3>Dental Implants</h3>

              <p>
                Permanent tooth replacement options designed
                to replace missing teeth and help restore oral
                function and a natural-looking smile.
              </p>

              <Link
                to="/treatments/dental-implants-jamshedpur"
                aria-label="Learn more about dental implants and permanent tooth replacement"
              >
                Learn More
                <FaArrowRight />
              </Link>
            </article>

            {/* DENTAL BRACES */}

            <article className="treatment-card">
              <div className="treatment-icon">
                <FaTeeth />
              </div>

              <h3>Dental Braces</h3>

              <p>
                Orthodontic treatment options designed to address
                teeth alignment, spacing and selected bite concerns.
              </p>

              <Link
                to="/treatments/dental-braces-jamshedpur"
                aria-label="Learn more about dental braces in Jamshedpur"
              >
                Learn More
                <FaArrowRight />
              </Link>
            </article>

            {/* ROOT CANAL TREATMENT */}

            <article className="treatment-card">
              <div className="treatment-icon">
                <FaTooth />
              </div>

              <h3>Root Canal Treatment</h3>

              <p>
                Treatment to address infection or damage inside a
                tooth and help preserve the natural tooth where possible.
              </p>

              <Link
                to="/treatments/root-canal-treatment-jamshedpur"
                aria-label="Learn more about root canal treatment in Jamshedpur"
              >
                Learn More
                <FaArrowRight />
              </Link>
            </article>

            {/* SMILE MAKEOVER */}

            <article className="treatment-card">
              <div className="treatment-icon">
                <FaMagic />
              </div>

              <h3>Smile Makeover</h3>

              <p>
                Personalized cosmetic dental treatments focused
                on improving smile aesthetics while maintaining
                a natural appearance.
              </p>

              <Link
                to="/treatments/smile-makeover-jamshedpur"
                aria-label="Learn more about smile makeover"
              >
                Learn More
                <FaArrowRight />
              </Link>
            </article>

            {/* TEETH WHITENING */}

            <article className="treatment-card">
              <div className="treatment-icon">
                <FaTeeth />
              </div>

              <h3>Teeth Whitening</h3>

              <p>
                Professional teeth whitening care to help improve
                the appearance of stained or discolored teeth.
              </p>

              <Link
                to="/treatments/teeth-whitening-jamshedpur"
                aria-label="Learn more about teeth whitening"
              >
                Learn More
                <FaArrowRight />
              </Link>
            </article>

            {/* DENTAL VENEERS */}

            <article className="treatment-card">
              <div className="treatment-icon">
                <FaSmile />
              </div>

              <h3>Dental Veneers</h3>

              <p>
                Cosmetic dental coverings that may help improve
                the appearance of tooth shape, color and selected
                smile concerns.
              </p>

              <Link
                to="/treatments/dental-veneers-jamshedpur"
                aria-label="Learn more about dental veneers in Jamshedpur"
              >
                Learn More
                <FaArrowRight />
              </Link>
            </article>

            {/* LASER DENTISTRY */}

            <article className="treatment-card">
              <div className="treatment-icon">
                <FaClinicMedical />
              </div>

              <h3>Laser Dentistry</h3>

              <p>
                Modern laser-assisted dental procedures designed
                for precision and minimally invasive treatment
                where clinically appropriate.
              </p>

              <Link
                to="/services"
                aria-label="Learn more about laser dentistry"
              >
                Learn More
                <FaArrowRight />
              </Link>
            </article>

            {/* FULL MOUTH REHABILITATION */}

            <article className="treatment-card">
              <div className="treatment-icon">
                <FaTooth />
              </div>

              <h3>Full Mouth Rehabilitation</h3>

              <p>
                Comprehensive treatment planning for patients
                who may need multiple restorative procedures to
                support oral function and smile health.
              </p>

              <Link
                to="/treatments/full-mouth-rehabilitation-jamshedpur"
                aria-label="Learn more about full mouth rehabilitation in Jamshedpur"
              >
                Learn More
                <FaArrowRight />
              </Link>
            </article>

            {/* GENERAL DENTAL CARE */}

            <article className="treatment-card">
              <div className="treatment-icon">
                <FaClinicMedical />
              </div>

              <h3>General Dental Care</h3>

              <p>
                Routine dental check-ups, preventive care and
                consultations to help maintain your oral health.
              </p>

              <Link
                to="/treatments/general-dental-care-jamshedpur"
                aria-label="Learn more about general dental care in Jamshedpur"
              >
                Learn More
                <FaArrowRight />
              </Link>
            </article>

            {/* DENTAL FILLINGS */}

            <article className="treatment-card">
              <div className="treatment-icon">
                <FaTooth />
              </div>

              <h3>Dental Fillings</h3>

              <p>
                Treatment options to restore teeth affected by
                cavities or selected forms of tooth damage.
              </p>

              <Link
                to="/treatments/dental-fillings-jamshedpur"
                aria-label="Learn more about dental fillings in Jamshedpur"
              >
                Learn More
                <FaArrowRight />
              </Link>
            </article>

            {/* COSMETIC DENTISTRY */}

            <article className="treatment-card">
              <div className="treatment-icon">
                <FaMagic />
              </div>

              <h3>Cosmetic Dentistry</h3>

              <p>
                Cosmetic treatment options planned around
                individual smile goals and dental needs.
              </p>

              <Link
                to="/treatments/cosmetic-dentistry-jamshedpur"
                aria-label="Learn more about cosmetic dentistry in Jamshedpur"
              >
                Learn More
                <FaArrowRight />
              </Link>
            </article>
          </div>

          <div className="treatments-footer">
            <Link
              to="/services"
              className="view-services"
            >
              View All Dental Services
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          MESSAGE FROM DIRECTOR
      ========================================================== */}

      <section
        className="director-section"
        aria-labelledby="director-heading"
      >
        <div className="container director-container">
          <div className="director-image">
            <img
              src={directorImage}
              alt="Dr. Fida, Director at F&H Aligners & Implant Dental Clinic in Jamshedpur"
              loading="lazy"
            />

            <div className="director-badge">
              Invisalign Provider &amp; Cosmetic Dentistry
            </div>
          </div>

          <div className="director-content">
            <span className="section-tag">
              FROM THE DIRECTOR'S DESK
            </span>

            <h2 id="director-heading">
              Message
              <br />
              <span>from the Director</span>
            </h2>

           <p>
  At F&amp;H Aligners &amp; Implant Dental Clinic in Bistupur,
  Jamshedpur, we believe dental care should be built around
  each patient's needs, comfort and smile goals.
</p>

<p>
  Our approach combines personalized treatment planning,
  clear communication and modern dental techniques to help
  patients understand their options and make informed
  decisions about their oral health.
</p>

<p>
  Whether you are considering Invisalign, clear aligners,
  dental braces, dental implants, smile designing or other
  dental treatments, our focus remains on providing
  individualized care and guidance.
</p>

            <div className="director-sign">
              <h3>Dr. Fida</h3>

              <span>
                Invisalign Provider &amp; Cosmetic Dentistry
              </span>

              <small>
                F&H Aligners & Implant Dental Clinic
              </small>
            </div>

            <div className="director-buttons">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="director-btn"
              >
                Book Appointment
                <FaArrowRight />
              </a>

              <Link
                to="/doctor"
                className="director-outline"
              >
                Meet Our Doctors
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          REAL SMILE TRANSFORMATIONS
      ========================================================== */}

      <section
        className="transform-section"
        aria-labelledby="transform-heading"
      >
        <div className="container transform-container">
          <div className="transform-left">
            <span className="section-tag">
              REAL SMILE STORIES
            </span>

            <h2 id="transform-heading">
              Real Smile
              <span> Transformations</span>
            </h2>

            <p>
              Explore smile transformation cases involving clear
              aligners, smile makeover procedures, dental implants
              and restorative dentistry. Each treatment plan is
              personalized to the patient's dental needs and goals.
            </p>

            <div className="transform-list">
              <div>✔ Clear Aligners</div>
              <div>✔ Smile Makeovers</div>
              <div>✔ Dental Implants</div>
              <div>✔ Cosmetic Dentistry</div>
              <div>✔ Full Mouth Rehabilitation</div>
            </div>

            <Link
              to="/services"
              className="transform-btn"
            >
              Explore Our Treatments
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================
          TRUSTED DENTISTS
      ========================================================== */}

      <section
        className="dentist-section"
        aria-labelledby="dentist-heading"
      >
        <div className="container dentist-container">
          <div className="dentist-left">
            <span className="section-tag">
              OUR DOCTORS
            </span>

            <h2 id="dentist-heading">
              Meet Your Trusted
              <br />
              Dentists in
              <br />
              <span>Jamshedpur</span>
            </h2>

            <p>
              Looking for a dentist in Jamshedpur? F&H Aligners &
              Implant Dental Clinic in Bistupur brings together
              dental specialists in orthodontics, implant dentistry,
              cosmetic dentistry and oral surgery. Our team includes
              an orthodontist and an oral and maxillofacial surgeon,
              offering personalized consultations for routine,
              restorative and specialized dental treatments.
            </p>

            <Link
              to="/doctor"
              className="dentist-btn"
            >
              View All Doctors
              <FaArrowRight />
            </Link>
          </div>

          <div className="dentist-right">
            <img
              src={doctor2}
              alt="Dr. Fida at F&H Aligners & Implant Dental Clinic in Jamshedpur"
              loading="lazy"
            />

            <div className="experience-card">
              <div className="exp-icon">
                <FaClinicMedical />
              </div>

              <div className="exp-text">
                <h3>15+</h3>
                <span>Years Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

{/* =========================================================
    GOOGLE PATIENT REVIEWS
========================================================== */}

<section
  className="reviews-section"
  aria-labelledby="reviews-heading"
>
  <div className="container">

    {/* SECTION HEADING */}

    <div className="reviews-heading">
      <span className="section-tag">
        PATIENT EXPERIENCES
      </span>

      <h2 id="reviews-heading">
        Smiles That Speak
        <span> for Themselves</span>
      </h2>

      <p>
        Read genuine feedback shared by patients about
        their experiences at F&amp;H Aligners &amp; Implant
        Dental Clinic.
      </p>
    </div>

    {/* GOOGLE RATING */}

    <div className="reviews-rating">
      <div className="reviews-google-mark">
        <span className="google-g">G</span>
        <span>Google Reviews</span>
      </div>

      <div className="reviews-rating-score">
        <strong>5.0</strong>

        <div
          className="review-stars"
          aria-label="5 out of 5 stars"
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <FaStar key={star} />
          ))}
        </div>

        <span>Based on 49 Google reviews</span>
      </div>
    </div>

    {/* CONTINUOUS REVIEW SLIDER */}

    <div className="reviews-slider">
      <div className="reviews-track">

        {[...patientReviews, ...patientReviews].map(
          (item, index) => (
            <article
              className="review-card"
              key={`${item.name}-${index}`}
            >

              {/* REVIEWER DETAILS */}

              <div className="review-card-top">
                <div className="review-avatar">
                  {item.initials}
                </div>

                <div className="review-person">
                  <h3>{item.name}</h3>
                  <span>{item.date}</span>
                </div>

                <span className="review-google">G</span>
              </div>

              {/* STAR RATING */}

              <div className="review-card-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} />
                ))}
              </div>

              {/* REVIEW CONTENT */}

              <FaQuoteLeft className="review-quote-icon" />

              <p className="review-text">
                {item.review}
              </p>

              <span className="review-source">
                Google Review
              </span>

            </article>
          )
        )}

      </div>
    </div>

    {/* VIEW ALL REVIEWS */}

    <div className="reviews-footer">
      <a
        href="https://maps.app.goo.gl/BM2AaqicsUFF4cAu6"
        target="_blank"
        rel="noopener noreferrer"
        className="reviews-btn reviews-primary-btn"
      >
        View All Google Reviews
        <FaArrowRight />
      </a>
    </div>

  </div>
</section>


      {/* =========================================================
          INSIDE F&H - CLINIC GALLERY
      ========================================================== */}

      <ClinicGallery />
    </>
  );
}

export default Hero;
