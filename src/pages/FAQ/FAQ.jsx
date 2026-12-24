
import { useEffect, useState } from "react";
import {
  FaPlus,
  FaMinus,
  FaArrowRight
} from "react-icons/fa";
import { Link } from "react-router-dom";
import "./FAQ.css";

const faqData = [
  {
    question: "What are Invisible Aligners?",
    answer:
      "Invisible aligners are clear, removable orthodontic trays designed to gradually straighten teeth. They offer a discreet alternative to traditional braces and can generally be removed while eating, drinking and cleaning your teeth."
  },
  {
    question: "What is Invisalign treatment?",
    answer:
      "Invisalign is a clear aligner system that uses a series of custom-made transparent trays to gradually move teeth. A dental professional assesses your teeth and bite to determine whether Invisalign treatment may be suitable for you."
  },
  {
    question: "Am I suitable for Clear Aligner treatment?",
    answer:
      "Clear aligners may help address orthodontic concerns such as crowded teeth, gaps and certain bite problems. Suitability depends on your individual dental condition and the complexity of the required tooth movements. A professional orthodontic assessment is necessary."
  },
  {
    question: "Are Dental Implants a Permanent Tooth Replacement Option?",
    answer:
      "Dental implants are a long-term option for replacing missing teeth. They are designed to support replacement teeth and restore aspects of chewing and appearance. Their longevity depends on factors such as oral health, treatment planning, maintenance and regular dental check-ups."
  },
  {
    question: "Is Dental Implant Treatment Painful?",
    answer:
      "Dental implant procedures are generally performed using local anaesthesia to help manage discomfort during treatment. Some soreness or swelling may occur afterwards. Your dentist will explain appropriate aftercare and medication based on your individual needs."
  },
  {
    question: "What is Comfort-Focused Dentistry?",
    answer:
      "Comfort-focused dentistry prioritises patient comfort through appropriate anaesthesia, considerate techniques and clear communication. At F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur, treatment and comfort-management options are discussed according to each patient's needs."
  },
  {
    question: "Is Root Canal Treatment Painful?",
    answer:
      "Root canal treatment is generally performed using local anaesthesia to help manage discomfort during the procedure. It is used to treat infection or inflammation inside a tooth. Your dentist can explain the procedure, aftercare and what to expect during recovery."
  },
  {
    question: "Do You Provide Dental Veneers in Jamshedpur?",
    answer:
      "Dental veneers are thin coverings placed on the visible surfaces of selected teeth to improve their appearance. Depending on the case, they may help address discolouration, chips and certain shape or spacing concerns. A dental consultation is necessary to assess suitability."
  },
  {
    question: "How Long Does Professional Teeth Whitening Last?",
    answer:
      "Teeth whitening results vary between individuals. Their duration depends on factors such as eating habits, lifestyle and oral hygiene. Following your dentist's advice and maintaining regular dental care may help manage surface stains."
  },
  {
    question: "Do You Provide Smile Makeover Treatments?",
    answer:
      "A smile makeover may involve cosmetic or restorative procedures such as teeth whitening, veneers, clear aligners and other treatments. The combination depends on your dental condition, oral health and smile goals."
  },
  {
    question: "How Can I Book a Dental Appointment?",
    answer:
      "You can enquire about an appointment through the Contact page or by calling +91 91222 66733. You can also contact F&H Aligners & Implant Dental Clinic through WhatsApp to discuss your appointment requirements."
  },
  {
    question: "Where Is F&H Aligners & Implant Dental Clinic Located?",
    answer:
      "F&H Aligners & Implant Dental Clinic is located at Chowdhary Road, Ram Das Bhatta, Bistupur, Jamshedpur, Jharkhand – 831001. Visit our Contact page for the Google Maps location and directions."
  }
];

function FAQ() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const schemaId = "fh-faq-schema";
    document.getElementById(schemaId)?.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqData.map(({ question, answer }) => ({
        "@type": "Question",
        "name": question,
        "acceptedAnswer": { "@type": "Answer", "text": answer },
      })),
    };

    const script = document.createElement("script");
    script.id = schemaId;
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => script.remove();
  }, []);

  const toggleFAQ = (index) => {
    setActive((current) => current === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="container">

        {/* FAQ HEADER */}
        <div className="section-title">
          <span>HAVE QUESTIONS?</span>

          <h1>Frequently Asked Questions</h1>

          <p>
            Find answers to common questions about Invisalign,
            clear aligners, dental implants, tooth replacement,
            dental veneers, teeth whitening and comfort-focused
            dental care at F&amp;H Aligners &amp; Implant Dental
            Clinic in Bistupur, Jamshedpur.
          </p>
        </div>

        {/* FAQ ACCORDION */}
        <div className="faq-container">
          {faqData.map((item, index) => {
            const isOpen = active === index;

            return (
              <div
                className={`faq-item ${isOpen ? "active" : ""}`}
                key={item.question}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                >
                  <span>{item.question}</span>

                  <span className="faq-icon" aria-hidden="true">
                    {isOpen ? <FaMinus /> : <FaPlus />}
                  </span>
                </button>

                <div
                  className="faq-answer"
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* RELATED TREATMENTS */}
        <div className="faq-related-links">
          <h2>Explore Our Dental Treatments</h2>

          <div className="faq-related-grid">
            <Link to="/treatments/clear-aligners-jamshedpur">
              Clear Aligners
            </Link>

            <Link to="/treatments/dental-implants-jamshedpur">
              Dental Implants
            </Link>

            <Link to="/treatments/dental-braces-jamshedpur">
              Dental Braces
            </Link>

            <Link to="/treatments/dental-veneers-jamshedpur">
              Dental Veneers
            </Link>

            <Link to="/treatments/teeth-whitening-jamshedpur">
              Teeth Whitening
            </Link>

            <Link to="/treatments/root-canal-treatment-jamshedpur">
              Root Canal Treatment
            </Link>
          </div>
        </div>

        {/* FAQ CONTACT CTA */}
        <div className="faq-cta">
          <div className="faq-cta-content">
            <h2>Still Have Questions?</h2>

            <p>
              Our dental team is here to help you understand
              your treatment options and take the next step
              towards a healthier smile.
            </p>
          </div>

          <Link to="/contact" className="faq-cta-btn">
            Book a Consultation
            <FaArrowRight />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default FAQ;
