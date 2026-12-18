
import { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import "./Treatment.css";
import { FaWhatsapp, FaArrowRight, FaMapMarkerAlt } from "react-icons/fa";

// Keep this consistent with SEO.jsx, index.html and sitemap.xml.
const SITE_URL = "https://www.fhalignersanddentalclinic.com";

const treatments = {
  "dental-implants-jamshedpur": {
    title: "Dental Implants in Jamshedpur",
    seoTitle:
      "Dental Implants & Permanent Tooth Replacement in Jamshedpur | F&H Dental Clinic",
    metaDescription:
      "Explore dental implants and permanent tooth replacement options at F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur.",
    subtitle: "Explore options for replacing missing teeth.",
    description:
      "Dental implants are one option for permanent tooth replacement. They are designed to support replacement teeth and restore aspects of chewing and appearance. At F&H Aligners & Implant Dental Clinic, patients can enquire about dental implants and missing teeth replacement consultations in Bistupur, Jamshedpur.",
    related: [
      "full-mouth-rehabilitation-jamshedpur",
      "dental-fillings-jamshedpur",
    ],
    sections: [
      {
        heading: "What are dental implants?",
        text: "Dental implants are artificial tooth roots placed in the jawbone to support replacement teeth. They can be considered as a long-term option for replacing missing teeth, depending on individual oral health, bone condition and clinical assessment.",
      },
      {
        heading: "Permanent tooth replacement options",
        text: "People with missing teeth may explore different tooth replacement options, including dental implants, bridges or dentures. A dental consultation helps determine which option may be appropriate for the patient's dental condition.",
      },
      {
        heading: "Who may consider dental implants?",
        text: "People with one or more missing teeth may be candidates for dental implants. A dentist needs to examine the gums, jawbone and overall oral health before recommending treatment.",
      },
      {
        heading: "What happens during a consultation?",
        text: "A dental implant consultation may include an oral examination, review of dental history and appropriate imaging. Your dentist can explain the available options, expected treatment stages and costs.",
      },
      {
        heading: "Why is treatment planning important?",
        text: "Every patient's dental condition is different. Proper assessment helps determine whether implants are suitable and whether additional procedures may be required.",
      },
    ],
  },

  "clear-aligners-jamshedpur": {
    title: "Clear Aligners in Jamshedpur",
    seoTitle: "Clear Aligners in Jamshedpur | F&H Dental Clinic",
    metaDescription:
      "Learn about clear aligner treatment at F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur. Enquire about teeth alignment consultations.",
    subtitle: "Learn about modern options for teeth alignment.",
    description:
      "Clear aligners are removable transparent trays designed to gradually move teeth. F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur offers consultations to help patients understand teeth alignment options and treatment suitability.",
    related: [
      "dental-braces-jamshedpur",
      "smile-makeover-jamshedpur",
    ],
    sections: [
      {
        heading: "What are clear aligners?",
        text: "Clear aligners are custom-made transparent trays that apply controlled pressure to move teeth gradually. They are generally removable for eating, drinking and cleaning.",
      },
      {
        heading: "Who can consider clear aligners?",
        text: "Clear aligners may be suitable for certain spacing, crowding and bite concerns. Suitability depends on the complexity of the case and should be assessed by a qualified dental professional.",
      },
      {
        heading: "What is the treatment process?",
        text: "Treatment generally begins with a dental examination and assessment. Digital scans or other records may be used to plan tooth movements and prepare a series of aligners.",
      },
      {
        heading: "How should aligners be maintained?",
        text: "Follow your dentist's instructions about daily wear, cleaning and storage. Regular follow-up appointments help monitor progress and make adjustments when necessary.",
      },
    ],
  },

  "dental-braces-jamshedpur": {
    title: "Dental Braces in Jamshedpur",
    seoTitle: "Dental Braces & Orthodontist in Jamshedpur | F&H Dental Clinic",
    metaDescription:
      "Explore braces treatment in Jamshedpur at F&H Aligners & Implant Dental Clinic, Bistupur. Enquire about orthodontic consultations for teeth alignment.",
    subtitle: "Explore orthodontic options for properly aligned teeth.",
    description:
      "Dental braces are orthodontic appliances used to gradually correct teeth alignment and certain bite concerns. If you are looking for braces treatment in Jamshedpur, F&H Aligners & Implant Dental Clinic in Bistupur offers consultations to help you understand available orthodontic options.",
    related: [
      "clear-aligners-jamshedpur",
      "smile-makeover-jamshedpur",
    ],
    sections: [
      {
        heading: "What are dental braces?",
        text: "Dental braces are orthodontic appliances that use brackets, wires or other components to apply controlled forces and gradually move teeth into planned positions.",
      },
      {
        heading: "Braces treatment in Jamshedpur",
        text: "Braces treatment may be recommended for crowded teeth, gaps, irregular alignment and certain bite problems. The orthodontic approach depends on the patient's age, dental condition and treatment requirements.",
      },
      {
        heading: "Who may need orthodontic treatment?",
        text: "People with crowded teeth, spacing concerns, overlapping teeth or certain bite irregularities may benefit from an orthodontic assessment. A qualified orthodontist determines the appropriate treatment.",
      },
      {
        heading: "Types of dental braces",
        text: "Different orthodontic appliances may be available depending on the case, including conventional metal braces and other braces systems. Your orthodontist can explain the suitable options after examination.",
      },
      {
        heading: "What is the braces treatment process?",
        text: "Treatment generally starts with an orthodontic examination and assessment of tooth alignment and bite. This is followed by treatment planning, placement of the braces and periodic follow-up appointments.",
      },
      {
        heading: "Braces versus clear aligners",
        text: "Braces and clear aligners are different orthodontic approaches. Their suitability depends on the complexity of the alignment concern, patient requirements and clinical assessment.",
      },
      {
        heading: "How to maintain oral hygiene with braces",
        text: "Brush carefully around brackets and wires, clean between teeth as advised and attend scheduled orthodontic appointments. Follow your dental professional's instructions about food and appliance care.",
      },
      {
        heading: "Orthodontic consultation in Bistupur",
        text: "A consultation at F&H Aligners & Implant Dental Clinic can help you understand your teeth alignment concerns and the orthodontic options that may be suitable for you.",
      },
    ],
  },

  "general-dental-care-jamshedpur": {
    title: "General Dental Care in Jamshedpur",
    seoTitle: "General Dentist & Dental Care in Jamshedpur | F&H Dental Clinic",
    metaDescription:
      "Looking for general dental care in Jamshedpur? Explore dental check-ups, consultations, preventive care and teeth cleaning at F&H Dental Clinic, Bistupur.",
    subtitle: "Everyday dental care for healthier teeth and gums.",
    description:
      "General dental care focuses on maintaining oral health through regular examinations, dental consultations and preventive care. F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur provides consultations to help patients understand their dental health and available treatment options.",
    related: [
      "dental-fillings-jamshedpur",
      "root-canal-treatment-jamshedpur",
    ],
    sections: [
      {
        heading: "What is general dental care?",
        text: "General dental care includes routine dental examinations, oral health assessments and treatments that help maintain healthy teeth and gums. Regular visits can help identify dental concerns at an early stage.",
      },
      {
        heading: "General dental check-up in Jamshedpur",
        text: "A dental check-up generally involves examining the teeth, gums and other parts of the mouth. Your dentist may identify cavities, gum concerns, tooth wear or other conditions that require attention.",
      },
      {
        heading: "Preventive dental care",
        text: "Preventive dental care includes maintaining proper oral hygiene, professional cleaning when recommended and following appropriate dental advice to reduce the risk of common oral health problems.",
      },
      {
        heading: "Teeth cleaning and polishing",
        text: "Professional teeth cleaning may help remove plaque and hardened deposits that regular brushing cannot remove. Your dentist can assess whether scaling and polishing are appropriate for your oral health.",
      },
      {
        heading: "When should you visit a dentist?",
        text: "You should consider a dental consultation for toothache, sensitivity, bleeding gums, visible cavities, bad breath or routine oral health assessment. Do not delay evaluation of persistent dental symptoms.",
      },
      {
        heading: "Dental consultation in Bistupur",
        text: "A consultation helps your dentist understand your concerns, examine your oral health and explain suitable treatment options based on your individual needs.",
      },
    ],
  },

  "full-mouth-rehabilitation-jamshedpur": {
    title: "Full Mouth Rehabilitation in Jamshedpur",
    seoTitle: "Full Mouth Rehabilitation in Jamshedpur | F&H Dental Clinic",
    metaDescription:
      "Explore full mouth rehabilitation in Jamshedpur at F&H Aligners & Implant Dental Clinic, Bistupur. Enquire about restorative dental consultations and treatment planning.",
    subtitle: "A comprehensive approach to restoring oral health and function.",
    description:
      "Full mouth rehabilitation is a comprehensive dental treatment approach designed to address multiple concerns involving teeth, bite and oral function. At F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur, patients can enquire about consultations to understand their restorative dental treatment options.",
    related: [
      "dental-implants-jamshedpur",
      "dental-veneers-jamshedpur",
    ],
    sections: [
      {
        heading: "What is full mouth rehabilitation?",
        text: "Full mouth rehabilitation, also called full mouth reconstruction, involves planning dental procedures to address multiple oral health concerns. The treatment plan is based on the condition of the teeth, gums, bite and supporting structures.",
      },
      {
        heading: "Who may need full mouth rehabilitation?",
        text: "It may be considered for individuals with multiple damaged or missing teeth, extensive tooth wear, difficulty chewing or several restorative dental concerns. A complete dental examination is necessary to determine suitability.",
      },
      {
        heading: "Treatments that may be included",
        text: "Depending on the clinical condition, a treatment plan may involve dental crowns, bridges, fillings, root canal treatment, dental implants or other restorative procedures. Not every patient requires all these treatments.",
      },
      {
        heading: "How is the treatment planned?",
        text: "Treatment planning generally begins with a detailed oral examination and review of dental history. Your dentist may recommend appropriate imaging and assessments before explaining the proposed treatment stages.",
      },
      {
        heading: "Restoring chewing function and dental appearance",
        text: "Full mouth rehabilitation aims to address oral health, tooth function and the appearance of the smile. The specific goals and expected outcomes depend on each patient's dental condition.",
      },
      {
        heading: "Why is professional assessment important?",
        text: "Comprehensive treatment may involve multiple procedures and stages. Professional assessment helps establish priorities and create a treatment plan suited to the patient's needs.",
      },
    ],
  },

  "dental-fillings-jamshedpur": {
    title: "Dental Fillings in Jamshedpur",
    seoTitle: "Dental Fillings & Composite Fillings in Jamshedpur | F&H Dental Clinic",
    metaDescription:
      "Looking for dental fillings in Jamshedpur? Learn about composite and tooth-coloured fillings at F&H Aligners & Implant Dental Clinic in Bistupur.",
    subtitle: "Understand treatment options for cavities and damaged teeth.",
    description:
      "Dental fillings are used to restore teeth affected by cavities or certain types of minor damage. F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur provides dental consultations to assess tooth damage and explain suitable restorative options.",
    related: [
      "root-canal-treatment-jamshedpur",
      "general-dental-care-jamshedpur",
    ],
    sections: [
      {
        heading: "What are dental fillings?",
        text: "Dental fillings are restorative materials used to repair teeth affected by decay or certain forms of damage. The choice of filling material depends on the location and extent of the affected area.",
      },
      {
        heading: "Composite fillings in Jamshedpur",
        text: "Composite fillings are tooth-coloured restorative materials used to repair selected cavities and minor tooth damage. Their colour can be matched to the natural appearance of teeth.",
      },
      {
        heading: "What are tooth-coloured fillings?",
        text: "Tooth-coloured fillings are designed to blend with the surrounding natural tooth structure. A dentist can explain whether composite material is appropriate for a particular tooth.",
      },
      {
        heading: "When might a dental filling be required?",
        text: "A filling may be recommended when a tooth has a cavity or certain types of minor damage. The dentist examines the affected tooth to determine the extent of the problem and the appropriate restoration.",
      },
      {
        heading: "What happens during a dental filling procedure?",
        text: "The procedure generally involves examining the tooth, removing decayed tissue when necessary, preparing the area and placing the selected restorative material. The exact process depends on the tooth and the extent of damage.",
      },
      {
        heading: "Why should cavities be assessed early?",
        text: "Untreated tooth decay can progress and may require more extensive treatment. A dental examination helps identify the condition and determine an appropriate treatment option.",
      },
    ],
  },

  "cosmetic-dentistry-jamshedpur": {
    title: "Cosmetic Dentistry in Jamshedpur",
    seoTitle: "Cosmetic Dentistry & Veneers in Jamshedpur | F&H Dental Clinic",
    metaDescription:
      "Explore cosmetic dentistry and dental veneers in Jamshedpur at F&H Aligners & Implant Dental Clinic in Bistupur. Enquire about a dental consultation.",
    subtitle: "Explore dental treatments focused on smile appearance.",
    description:
      "Cosmetic dentistry includes dental procedures intended to improve the appearance of teeth and smiles. Patients exploring veneers in Jamshedpur can enquire about dental veneer consultations, teeth whitening and other cosmetic dental options at F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur.",
    related: [
      "dental-veneers-jamshedpur",
      "teeth-whitening-jamshedpur",
    ],
    sections: [
      {
        heading: "What is cosmetic dentistry?",
        text: "Cosmetic dentistry focuses on aspects of dental appearance such as tooth colour, shape, spacing and overall smile aesthetics.",
      },
      {
        heading: "Dental veneers in Jamshedpur",
        text: "Dental veneers are thin coverings designed to improve the appearance of selected teeth. Depending on the case, veneers may help address concerns involving tooth shape, colour, size or minor visible imperfections. A dental examination is necessary to assess suitability.",
      },
      {
        heading: "Available cosmetic treatment options",
        text: "Depending on individual needs, options may include professional teeth whitening, dental veneers, bonding and other restorative or aesthetic procedures.",
      },
      {
        heading: "Why is a dental consultation important?",
        text: "A consultation helps assess existing dental conditions, understand your expectations and identify suitable treatment options.",
      },
      {
        heading: "Personalized treatment planning",
        text: "Cosmetic dental treatment should consider oral health, tooth structure, individual preferences and long-term maintenance.",
      },
    ],
  },

  "dental-veneers-jamshedpur": {
    title: "Dental Veneers in Jamshedpur",
    seoTitle: "Dental Veneers in Jamshedpur | F&H Dental Clinic",
    metaDescription:
      "Learn about dental veneers in Jamshedpur at F&H Aligners & Implant Dental Clinic in Bistupur. Enquire about a cosmetic dentistry consultation.",
    subtitle: "Explore dental veneer options for improving smile appearance.",
    description:
      "Dental veneers are thin coverings designed to improve the appearance of selected teeth. If you are exploring veneers in Jamshedpur, F&H Aligners & Implant Dental Clinic in Bistupur offers consultations to help you understand treatment options and suitability.",
    related: [
      "cosmetic-dentistry-jamshedpur",
      "smile-makeover-jamshedpur",
    ],
    sections: [
      {
        heading: "What are dental veneers?",
        text: "Dental veneers are thin coverings placed over the visible surface of selected teeth to improve their appearance. The type of veneer and treatment approach depend on individual dental needs.",
      },
      {
        heading: "What concerns can veneers address?",
        text: "Depending on the case, veneers may help improve the appearance of certain discolourations, chips, uneven shapes, gaps or other visible imperfections.",
      },
      {
        heading: "Who may be suitable for dental veneers?",
        text: "Veneers may be considered by people who want to improve the appearance of their teeth. A dentist must assess tooth structure, gum health, bite and other factors before recommending treatment.",
      },
      {
        heading: "What happens during a veneer consultation?",
        text: "The consultation may include an examination of your teeth and gums, a discussion of your smile goals and an explanation of suitable treatment options, expected stages and maintenance.",
      },
      {
        heading: "How should veneers be maintained?",
        text: "Good oral hygiene, regular dental check-ups and following your dentist's care instructions can help maintain your oral health and the condition of dental restorations.",
      },
    ],
  },

  "smile-makeover-jamshedpur": {
    title: "Smile Makeover in Jamshedpur",
    seoTitle: "Smile Makeover in Jamshedpur | F&H Dental Clinic",
    metaDescription:
      "Discover personalized smile makeover options at F&H Aligners & Implant Dental Clinic in Jamshedpur. Enquire about a consultation.",
    subtitle: "Explore personalized options to improve your smile.",
    description:
      "A smile makeover may involve one or more cosmetic or restorative dental procedures planned according to individual dental needs. Enquire about smile makeover consultations at F&H Aligners & Implant Dental Clinic in Jamshedpur.",
    related: [
      "cosmetic-dentistry-jamshedpur",
      "clear-aligners-jamshedpur",
    ],
    sections: [
      {
        heading: "What is a smile makeover?",
        text: "A smile makeover is a personalized approach that may combine different dental procedures to address concerns involving tooth appearance, shape, colour or alignment.",
      },
      {
        heading: "Which treatments may be included?",
        text: "Depending on clinical assessment, treatment planning may involve teeth whitening, dental bonding, veneers, orthodontic treatment or restorative procedures.",
      },
      {
        heading: "How is a smile makeover planned?",
        text: "Your dentist evaluates your teeth, gums and bite, discusses your expectations and explains the procedures that may be appropriate.",
      },
      {
        heading: "Maintaining your results",
        text: "Regular dental check-ups and good oral hygiene are important for maintaining dental health after cosmetic or restorative procedures.",
      },
    ],
  },

  "teeth-whitening-jamshedpur": {
    title: "Teeth Whitening in Jamshedpur",
    seoTitle: "Teeth Whitening in Jamshedpur | F&H Dental Clinic",
    metaDescription:
      "Learn about professional teeth whitening options at F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur.",
    subtitle: "Learn about professional teeth whitening options.",
    description:
      "Professional teeth whitening is a dental procedure intended to reduce certain types of tooth discolouration. Contact F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur to enquire about consultation options.",
    related: [
      "cosmetic-dentistry-jamshedpur",
      "dental-veneers-jamshedpur",
    ],
    sections: [
      {
        heading: "What is professional teeth whitening?",
        text: "Teeth whitening uses approved whitening agents to lighten the colour of natural teeth. The suitability and expected results depend on the cause of discolouration and individual dental health.",
      },
      {
        heading: "What causes tooth discolouration?",
        text: "Tooth colour can change due to ageing, food and drink stains, tobacco exposure, certain medicines and other dental conditions.",
      },
      {
        heading: "Is teeth whitening suitable for everyone?",
        text: "Not everyone is a suitable candidate. A dental examination can help identify cavities, gum concerns, sensitivity and other conditions that should be considered before whitening.",
      },
      {
        heading: "How can you maintain tooth colour?",
        text: "Good oral hygiene, regular dental cleaning and following professional advice may help manage surface stains.",
      },
    ],
  },

  "root-canal-treatment-jamshedpur": {
    title: "Root Canal Treatment in Jamshedpur",
    seoTitle: "Root Canal Treatment in Jamshedpur | F&H Dental Clinic",
    metaDescription:
      "Learn about root canal treatment at F&H Aligners & Implant Dental Clinic in Jamshedpur. Enquire about a dental examination and consultation.",
    subtitle: "Understand treatment for an infected or damaged tooth.",
    description:
      "Root canal treatment is used to treat problems affecting the pulp inside a tooth. Enquire about dental examination and treatment options at F&H Aligners & Implant Dental Clinic in Jamshedpur.",
    related: [
      "dental-fillings-jamshedpur",
      "general-dental-care-jamshedpur",
    ],
    sections: [
      {
        heading: "What is root canal treatment?",
        text: "Root canal treatment involves removing infected or inflamed pulp from inside a tooth, cleaning and shaping the root canal system, and sealing it.",
      },
      {
        heading: "When might root canal treatment be needed?",
        text: "Deep decay, cracks, dental injury or infection may affect the pulp. A dental examination and appropriate investigations help determine whether root canal treatment is required.",
      },
      {
        heading: "What happens during the procedure?",
        text: "The procedure generally involves local anaesthesia, removal of affected pulp tissue, cleaning and sealing the canals. A suitable final restoration may also be recommended.",
      },
      {
        heading: "Comfort-focused root canal treatment",
        text: "At F&H Aligners & Implant Dental Clinic, root canal treatment is planned with attention to patient comfort at every stage. Local anaesthesia may be used when clinically appropriate to help minimise discomfort during the procedure. Our dental team also considers individual concerns and explains each step to help patients feel informed and at ease throughout their treatment. The experience may vary depending on the individual condition.",
      },
      {
        heading: "Why should dental problems be assessed early?",
        text: "Tooth pain, swelling or sensitivity should be evaluated by a dentist. Early assessment can help identify the cause and appropriate treatment.",
      },
    ],
  },
};

function Treatment() {
  const { slug } = useParams();
  const treatment = treatments[slug];

  const whatsappMessage = encodeURIComponent(
    `Hello, I would like to enquire about ${
      treatment?.title || "a dental treatment"
    } at F&H Aligners & Implant Dental Clinic. Please share the details.`
  );

  const whatsappLink = `https://wa.me/919122266733?text=${whatsappMessage}`;

  const relatedTreatments = treatment?.related
    ?.map((relatedSlug) => ({
      slug: relatedSlug,
      ...treatments[relatedSlug],
    }))
    .filter((item) => item.title);

  useEffect(() => {
    if (!treatment) return undefined;

    const pageUrl = `${SITE_URL}/treatments/${slug}`;

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: treatment.title,
      description: treatment.metaDescription,
      url: pageUrl,
      about: {
        "@type": "Thing",
        name: treatment.title.replace(" in Jamshedpur", ""),
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${SITE_URL}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: treatment.title,
            item: pageUrl,
          },
        ],
      },
    };

    document
      .querySelectorAll('script[data-treatment-schema="true"]')
      .forEach((script) => script.remove());

    const schemaScript = document.createElement("script");
    schemaScript.type = "application/ld+json";
    schemaScript.textContent = JSON.stringify(structuredData);
    schemaScript.setAttribute("data-treatment-schema", "true");

    document.head.appendChild(schemaScript);

    return () => {
      schemaScript.remove();
    };
  }, [slug, treatment]);

  if (!treatment) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="treatment-page">
      <section className="treatment-hero">
        <div className="treatment-container">
          <nav className="treatment-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{treatment.title}</span>
          </nav>

          <h1>{treatment.title}</h1>

          <p className="treatment-subtitle">{treatment.subtitle}</p>

          <p className="treatment-intro">{treatment.description}</p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="treatment-cta"
            aria-label={`Enquire about ${treatment.title} on WhatsApp`}
          >
            <FaWhatsapp />
            Enquire on WhatsApp
          </a>
        </div>
      </section>

      <section className="treatment-content">
        <div className="treatment-container">
          <h2>
            Understanding{" "}
            {treatment.title.replace(" in Jamshedpur", "")}
          </h2>

          {treatment.sections.map((section) => (
            <article className="treatment-section" key={section.heading}>
              <h3>{section.heading}</h3>
              <p>{section.text}</p>
            </article>
          ))}

          {relatedTreatments.length > 0 && (
            <section className="treatment-related">
              <h2>Related Dental Treatments</h2>

              <p>
                Explore other dental treatments and consultation options
                available at F&amp;H Aligners &amp; Implant Dental Clinic.
              </p>

              <div className="treatment-related-grid">
                {relatedTreatments.map((item) => (
                  <Link
                    to={`/treatments/${item.slug}`}
                    className="treatment-related-card"
                    key={item.slug}
                  >
                    <span>{item.title}</span>
                    <FaArrowRight aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div className="treatment-contact">
            <h2>Looking for Dental Care in Jamshedpur?</h2>

            <p>
              Contact F&amp;H Aligners &amp; Implant Dental Clinic in Bistupur,
              Jamshedpur to enquire about a dental consultation.
            </p>

            <a href="tel:+919122266733">
              Call +91 91222 66733
            </a>

            <Link to="/contact">Visit Contact Page</Link>

            <a
              href="https://maps.app.goo.gl/BM2AaqicsUFF4cAu6"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaMapMarkerAlt />
              Get Directions
            </a>
          </div>

          <p className="treatment-disclaimer">
            The information on this page is for general educational purposes
            only. Treatment suitability, procedures and outcomes vary between
            individuals. Consult a qualified dental professional for advice
            about your dental condition.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Treatment;
