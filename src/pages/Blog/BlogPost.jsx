
import { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCalendarAlt,
  FaClock,
  FaWhatsapp,
} from "react-icons/fa";

import clearAlignersImage from "../../assets/images/blog/Clear Aligners vs Braces.jpeg";
import dentalImplantsImage from "../../assets/images/blog/Dental Implants.jpeg";
import rootCanalImage from "../../assets/images/blog/Root Canal.jpeg";
import regularCheckupImage from "../../assets/images/blog/Regular Dental CheckUp.jpeg";
import teethWhiteningImage from "../../assets/images/blog/Teeth Whitening.jpeg";
import fullMouthRehabilitationImage from "../../assets/images/blog/Full Mouth Rehabitation.jpeg";

import "./BlogPost.css";

// IMPORTANT:
// Keep this identical to the canonical domain configured in SEO.jsx.
// Verify your www/non-www redirect before changing it.
const SITE_URL = "https://www.fhalignersanddentalclinic.com";

const articles = {
  "clear-aligners-vs-braces": {
    title: "Clear Aligners vs Braces: Which Is Right for You?",
    category: "Orthodontics",
    date: "December 18, 2026",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    readTime: "6 min read",
    image: clearAlignersImage,
    description:
      "Understand the differences between clear aligners and traditional braces and learn what to discuss with your orthodontist.",
    sections: [
      {
        heading: "Understanding Clear Aligners",
        paragraphs: [
          "Clear aligners are removable, transparent trays designed to gradually move teeth into planned positions. They are made for an individual patient's treatment plan and are replaced periodically as treatment progresses.",
          "Their discreet appearance and removable design make them an option worth discussing with an orthodontist. Consistent wear, as prescribed by the treating dentist, is important.",
        ],
      },
      {
        heading: "Understanding Traditional Braces",
        paragraphs: [
          "Traditional braces use brackets attached to the teeth and a wire that applies controlled pressure to guide tooth movement.",
          "Braces remain fixed during treatment. They may be considered for a range of alignment and bite concerns, depending on the clinical assessment.",
        ],
      },
      {
        heading: "Key Differences Between Aligners and Braces",
        paragraphs: [
          "Clear aligners can be removed for eating and cleaning, while traditional braces remain attached to the teeth. Aligners are less noticeable, whereas braces are visible when smiling.",
          "Both options require professional monitoring, good oral hygiene and regular appointments. The suitability of either option depends on tooth position, bite, treatment complexity and patient habits.",
        ],
      },
      {
        heading: "Which Option Should You Choose?",
        paragraphs: [
          "There is no single option that is right for everyone. An orthodontic consultation helps assess your teeth, bite and treatment goals before recommending an approach.",
          "Ask your dentist about expected treatment duration, maintenance, appointment frequency and the responsibilities involved with each option.",
        ],
      },
    ],
  },

  "dental-implants-guide": {
    title: "Dental Implants: A Guide to Replacing Missing Teeth",
    category: "Dental Implants",
    date: "December 18, 2026",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    readTime: "7 min read",
    image: dentalImplantsImage,
    description:
      "Learn about dental implants, the general treatment process and the factors dentists consider when assessing suitability.",
    sections: [
      {
        heading: "What Are Dental Implants?",
        paragraphs: [
          "Dental implants are fixtures placed in the jawbone to support replacement teeth. They can be used to replace a single missing tooth or to support larger tooth-replacement restorations.",
          "A completed implant restoration commonly includes the implant fixture, a connecting component and a crown or other prosthesis.",
        ],
      },
      {
        heading: "Who May Be Suitable for Dental Implants?",
        paragraphs: [
          "Suitability depends on several factors, including general health, gum health, jawbone condition, oral hygiene and individual treatment needs.",
          "A dental examination and appropriate investigations help the dentist determine whether implants are a suitable option.",
        ],
      },
      {
        heading: "The General Treatment Process",
        paragraphs: [
          "Treatment generally begins with a consultation, examination and planning. If appropriate, the implant is placed and allowed time to integrate with the surrounding bone.",
          "Once the dentist determines that the site is ready, the replacement tooth or restoration can be planned and fitted. The sequence and timing vary between patients.",
        ],
      },
      {
        heading: "Caring for Dental Implants",
        paragraphs: [
          "Implant-supported teeth require regular brushing, careful cleaning around the restoration and routine dental reviews.",
          "Your dentist can recommend suitable cleaning tools and a maintenance schedule based on your restoration and oral health.",
        ],
      },
    ],
  },

  "root-canal-treatment-guide": {
    title: "Root Canal Treatment: What Patients Should Know",
    category: "General Dentistry",
    date: "December 18, 2026",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    readTime: "5 min read",
    image: rootCanalImage,
    description:
      "Understand why root canal treatment may be recommended, how it is generally performed and what happens afterwards.",
    sections: [
      {
        heading: "What Is Root Canal Treatment?",
        paragraphs: [
          "Root canal treatment is a dental procedure used to treat infection or inflammation affecting the soft tissue inside a tooth, known as the dental pulp.",
          "The aim is to clean and disinfect the root canal system and seal it so the tooth can be retained where clinically appropriate.",
        ],
      },
      {
        heading: "When Might It Be Needed?",
        paragraphs: [
          "Deep decay, cracks, dental trauma or other problems can affect the pulp. Symptoms may include toothache, sensitivity or swelling, although some teeth may not cause noticeable symptoms.",
          "A dentist examines the tooth and may recommend dental X-rays or other tests to determine the cause of the problem.",
        ],
      },
      {
        heading: "What Happens During Treatment?",
        paragraphs: [
          "The dentist accesses the inside of the tooth, removes affected pulp tissue, cleans the canal system and seals it with suitable materials.",
          "The exact procedure depends on the tooth and its condition. Some teeth may need a protective crown or another restoration afterwards.",
        ],
      },
      {
        heading: "Aftercare and Follow-up",
        paragraphs: [
          "Follow the instructions provided by your dentist and attend recommended follow-up appointments. Avoid putting excessive pressure on a tooth that has not yet received its final restoration.",
          "Contact your dentist if pain, swelling or other symptoms persist or worsen.",
        ],
      },
    ],
  },

  "importance-of-regular-dental-checkups": {
    title: "Why Regular Dental Check-ups Matter for Your Oral Health",
    category: "Oral Hygiene",
    date: "December 18, 2026",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    readTime: "4 min read",
    image: regularCheckupImage,
    description:
      "Learn how routine dental visits help monitor oral health and identify concerns that may need attention.",
    sections: [
      {
        heading: "Why Are Dental Check-ups Important?",
        paragraphs: [
          "Regular dental check-ups allow a dentist to examine your teeth, gums and other oral structures. They can help identify changes that may not be obvious at home.",
          "The recommended frequency of visits depends on your oral health, dental history and individual risk factors.",
        ],
      },
      {
        heading: "What Happens During a Check-up?",
        paragraphs: [
          "A routine visit may include an examination of the teeth and gums, a review of your dental history and a discussion of any concerns or symptoms.",
          "Professional cleaning or further investigations may be recommended when appropriate.",
        ],
      },
      {
        heading: "Daily Habits That Support Oral Health",
        paragraphs: [
          "Brush twice daily with fluoride toothpaste, clean between your teeth every day and follow advice from your dentist.",
          "Limiting frequent sugary snacks and drinks can also help reduce the risk of tooth decay.",
        ],
      },
      {
        heading: "When Should You Book a Visit?",
        paragraphs: [
          "Do not wait for a routine appointment if you experience persistent tooth pain, swelling, bleeding gums or a dental injury. Seek advice from a dental professional.",
        ],
      },
    ],
  },

  "professional-teeth-whitening-guide": {
    title: "Professional Teeth Whitening: What to Expect",
    category: "Cosmetic Dentistry",
    date: "December 18, 2026",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    readTime: "5 min read",
    image: teethWhiteningImage,
    description:
      "Explore professional teeth whitening, how suitability is assessed and what patients should know about aftercare.",
    sections: [
      {
        heading: "What Is Professional Teeth Whitening?",
        paragraphs: [
          "Professional teeth whitening is a cosmetic dental procedure that uses approved whitening agents to lighten the appearance of natural teeth.",
          "The process should begin with a dental assessment to check oral health and identify the cause of tooth discolouration.",
        ],
      },
      {
        heading: "Is Teeth Whitening Suitable for Everyone?",
        paragraphs: [
          "Whitening may not be appropriate for every patient. Existing cavities, gum problems, restorations and certain types of discolouration can affect the treatment plan.",
          "Crowns, veneers and fillings do not whiten in the same way as natural tooth enamel.",
        ],
      },
      {
        heading: "What Happens During the Procedure?",
        paragraphs: [
          "The dentist examines your teeth and discusses your expectations. If whitening is suitable, the treatment method and product are selected according to your needs.",
          "The number of sessions and the degree of colour change vary between individuals.",
        ],
      },
      {
        heading: "Maintaining Your Results",
        paragraphs: [
          "Good oral hygiene and regular dental care help maintain a healthy-looking smile. Your dentist may also advise you about foods, drinks and habits that can contribute to staining.",
          "Avoid using unverified whitening products without professional guidance.",
        ],
      },
    ],
  },

  "full-mouth-rehabilitation-guide": {
    title: "Full Mouth Rehabilitation: Understanding the Treatment",
    category: "Dental Rehabilitation",
    date: "December 18, 2026",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    readTime: "7 min read",
    image: fullMouthRehabilitationImage,
    description:
      "Understand full mouth rehabilitation, the dental concerns it may address and why treatment planning is individualised.",
    sections: [
      {
        heading: "What Is Full Mouth Rehabilitation?",
        paragraphs: [
          "Full mouth rehabilitation is a comprehensive approach to restoring the function, health and appearance of multiple teeth.",
          "Depending on a patient's needs, the plan may involve a combination of restorative, periodontal, orthodontic or prosthetic dental procedures.",
        ],
      },
      {
        heading: "When Might It Be Considered?",
        paragraphs: [
          "A dentist may discuss full mouth rehabilitation when several teeth are damaged, worn, missing or affected by complex dental problems.",
          "The treatment plan depends on the condition of the teeth, gums, bite and supporting structures.",
        ],
      },
      {
        heading: "Why Is Treatment Planning Important?",
        paragraphs: [
          "Comprehensive rehabilitation requires careful assessment. The dentist may examine tooth structure, gum health, bite relationships and existing restorations.",
          "Where needed, investigations and consultations with other dental specialists may form part of the planning process.",
        ],
      },
      {
        heading: "What Can the Treatment Plan Include?",
        paragraphs: [
          "Depending on clinical requirements, treatment may include fillings, crowns, bridges, implants, root canal treatment or gum care.",
          "Not every patient needs all these procedures. The sequence, duration and cost depend on the individual treatment plan.",
        ],
      },
      {
        heading: "Maintaining Your Oral Health Afterwards",
        paragraphs: [
          "After rehabilitation, daily oral hygiene and regular dental reviews remain important. Your dentist will explain how to care for the restorations and when to return for maintenance.",
        ],
      },
    ],
  },
};

function BlogPost() {
  const { slug } = useParams();
  const article = articles[slug];

  useEffect(() => {
    const previousScript = document.getElementById("blog-post-schema");

    if (previousScript) {
      previousScript.remove();
    }

    if (!article) return;

    const canonicalUrl = `${SITE_URL}/blog/${slug}`;

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: article.title,
      description: article.description,
      image: new URL(article.image, SITE_URL).href,
      datePublished: article.datePublished,
      dateModified: article.dateModified,
      articleSection: article.category,
      inLanguage: "en-IN",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonicalUrl,
      },
      author: {
        "@type": "Organization",
        name: "F&H Aligners & Implant Dental Clinic",
      },
      publisher: {
        "@type": "Organization",
        name: "F&H Aligners & Implant Dental Clinic",
        url: SITE_URL,
      },
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "blog-post-schema";
    script.textContent = JSON.stringify(schema);

    document.head.appendChild(script);

    return () => {
      const existingScript = document.getElementById("blog-post-schema");

      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [article, slug]);

  if (!article) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <main className="blog-post-page">
      <div className="blog-post-container">
        {/* BACK NAVIGATION */}
        <Link to="/blog" className="blog-post-back">
          <FaArrowLeft aria-hidden="true" />
          Back to Dental Blog
        </Link>

        {/* ARTICLE HEADER */}
        <header className="blog-post-header">
          <span className="blog-post-category">
            {article.category}
          </span>

          <h1>{article.title}</h1>

          <p className="blog-post-description">
            {article.description}
          </p>

          <div className="blog-post-meta">
            <span>
              <FaCalendarAlt aria-hidden="true" />
              {article.date}
            </span>

            <span>
              <FaClock aria-hidden="true" />
              {article.readTime}
            </span>
          </div>
        </header>

        {/* ARTICLE COVER IMAGE */}
        <div className="blog-post-cover">
          <img
            src={article.image}
            alt={article.title}
            fetchPriority="high"
            decoding="async"
          />
        </div>

        {/* ARTICLE CONTENT AND SIDEBAR */}
        <div className="blog-post-layout">
          <article className="blog-post-content">
            <p className="blog-post-introduction">
              Good oral health is an important part of overall wellbeing.
              Understanding your dental treatment options can help you have
              more informed conversations with your dentist.
            </p>

            {article.sections.map((section, index) => (
              <section key={index}>
                <h2>{section.heading}</h2>

                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}
              </section>
            ))}

            {/* MEDICAL DISCLAIMER */}
            <div className="blog-post-disclaimer">
              <strong>Please note:</strong> Every smile is unique. Our dental
              team can help you understand the most suitable treatment
              options based on your individual dental needs.
            </div>

            {/* AUTHOR / CLINIC INFORMATION */}
            <div className="blog-post-author">
              <h3>F&H Aligners & Implant Dental Clinic</h3>

              <p>
                Dental care and treatment guidance in Bistupur, Jamshedpur.
              </p>
            </div>
          </article>

          {/* SIDEBAR */}
          <aside className="blog-post-sidebar">
            <div className="blog-sidebar-card">
              <h3>Need Dental Guidance?</h3>

              <p>
                Discuss your dental concerns and treatment options with our
                clinic team.
              </p>

              <a
                href="https://wa.me/919122266733"
                target="_blank"
                rel="noopener noreferrer"
                className="blog-sidebar-button"
              >
                <FaWhatsapp aria-hidden="true" />
                Contact on WhatsApp
              </a>

              <Link to="/contact" className="blog-sidebar-link">
                Clinic Information
                <FaArrowRight aria-hidden="true" />
              </Link>
            </div>

            <div className="blog-sidebar-card blog-sidebar-location">
              <h3>Visit Our Clinic</h3>

              <p>F&H Aligners & Implant Dental Clinic</p>

              <p>
                Bistupur, Jamshedpur, Jharkhand
              </p>

              <Link to="/contact" className="blog-sidebar-link">
                Get Directions
                <FaArrowRight aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>

        {/* BOTTOM NAVIGATION */}
        <div className="blog-post-bottom">
          <Link to="/blog">
            <FaArrowLeft aria-hidden="true" />
            Explore More Articles
          </Link>
        </div>
      </div>
    </main>
  );
}

export default BlogPost;
