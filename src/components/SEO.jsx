
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.fhalignersanddentalclinic.com";

const defaultSEO = {
  title:
    "Best Dental Clinic in Jamshedpur | F&H Aligners & Implant Dental Clinic",
  description:
    "Looking for a dentist in Jamshedpur? Visit F&H Aligners & Implant Dental Clinic in Bistupur for dental implants, clear aligners, braces, cosmetic dentistry and personalized dental care.",
};

const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

const pageSEO = {
  "/": {
    title:
      "Best Dental Clinic in Jamshedpur | F&H Aligners & Implant Dental Clinic",
    description:
      "Looking for a dentist in Jamshedpur? Visit F&H Aligners & Implant Dental Clinic in Bistupur for dental implants, clear aligners, braces, cosmetic dentistry, teeth whitening and comprehensive dental care.",
  },

  "/about": {
    title: "About Our Dental Clinic in Jamshedpur | F&H Dental Clinic",
    description:
      "Learn about F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur, our dental care approach, facilities and commitment to personalized patient care.",
  },

  "/services": {
    title: "Dental Treatments & Services in Jamshedpur | F&H Dental Clinic",
    description:
      "Explore dental treatments at F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur, including dental implants, permanent tooth replacement, clear aligners, braces, veneers, teeth whitening and comfort-focused dental care.",
  },

  "/doctor": {
    title: "Meet Our Dental Specialists in Jamshedpur | F&H Dental Clinic",
    description:
      "Meet the dental specialists at F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur, including Dr. Fida, Dr. Hazra, Dr. Vasan and Dr. Dutta, offering care across aligners, implant dentistry, orthodontics and oral surgery.",
  },

  "/faq": {
    title: "Dental FAQs in Jamshedpur | F&H Dental Clinic",
    description:
      "Get answers to common questions about dental implants, clear aligners, braces, veneers, teeth whitening, root canal treatment and other dental services at F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur.",
  },

  "/contact": {
    title: "Contact F&H Dental Clinic in Bistupur, Jamshedpur",
    description:
      "Get in touch with F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur, to book a dental consultation or enquire about dental implants, aligners, braces and other dental treatments.",
  },

  "/blog": {
    title: "Dental Health Blog & Expert Tips | F&H Dental Clinic Jamshedpur",
    description:
      "Explore dental health articles, oral hygiene tips and helpful guides about clear aligners, dental implants, braces, root canal treatment and smile care from F&H Dental Clinic in Bistupur, Jamshedpur.",
  },
};

const treatmentSEO = {
  "dental-implants-jamshedpur": {
    title:
      "Dental Implants & Permanent Tooth Replacement in Jamshedpur | F&H Dental Clinic",
    description:
      "Explore dental implants and permanent tooth replacement options at F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur. Enquire about an implant consultation.",
  },

  "clear-aligners-jamshedpur": {
    title: "Clear Aligners & Invisalign in Jamshedpur | F&H Dental Clinic",
    description:
      "Learn about clear aligner and Invisalign treatment at F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur. Enquire about teeth alignment consultations.",
  },

  "dental-braces-jamshedpur": {
    title: "Dental Braces & Orthodontic Treatment in Jamshedpur | F&H Dental Clinic",
    description:
      "Explore dental braces and orthodontic consultation options at F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur.",
  },

  "general-dental-care-jamshedpur": {
    title: "General Dentist & Dental Care in Jamshedpur | F&H Dental Clinic",
    description:
      "Looking for general dental care in Jamshedpur? Explore dental check-ups, preventive care and professional teeth cleaning at F&H Dental Clinic in Bistupur.",
  },

  "full-mouth-rehabilitation-jamshedpur": {
    title: "Full Mouth Rehabilitation in Jamshedpur | F&H Dental Clinic",
    description:
      "Explore full mouth rehabilitation and restorative dental treatment planning at F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur.",
  },

  "dental-fillings-jamshedpur": {
    title: "Dental & Composite Fillings in Jamshedpur | F&H Dental Clinic",
    description:
      "Learn about composite and tooth-coloured dental fillings at F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur. Enquire about a dental examination.",
  },

  "cosmetic-dentistry-jamshedpur": {
    title: "Cosmetic Dentistry & Smile Designing in Jamshedpur | F&H Dental Clinic",
    description:
      "Explore cosmetic dentistry, dental veneers and smile designing options at F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur.",
  },

  "dental-veneers-jamshedpur": {
    title: "Dental Veneers in Jamshedpur | F&H Dental Clinic",
    description:
      "Explore dental veneers in Jamshedpur at F&H Aligners & Implant Dental Clinic in Bistupur. Learn about veneer options for improving your smile's appearance.",
  },

  "smile-makeover-jamshedpur": {
    title: "Smile Makeover & Smile Designing in Jamshedpur | F&H Dental Clinic",
    description:
      "Discover personalized smile makeover and smile designing options at F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur.",
  },

  "teeth-whitening-jamshedpur": {
    title: "Professional Teeth Whitening in Jamshedpur | F&H Dental Clinic",
    description:
      "Learn about professional teeth whitening options at F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur.",
  },

  "root-canal-treatment-jamshedpur": {
    title: "Root Canal Treatment in Jamshedpur | F&H Dental Clinic",
    description:
      "Learn about root canal treatment and comfort-focused dental care at F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur.",
  },
};

const blogSEO = {
  "clear-aligners-vs-braces": {
    title:
      "Clear Aligners vs Braces: Which Is Right for You? | F&H Dental Clinic",
    description:
      "Understand the differences between clear aligners and traditional braces, including appearance, maintenance and suitability. Explore your teeth alignment options at F&H Dental Clinic, Jamshedpur.",
  },

  "dental-implants-guide": {
    title: "Dental Implants: A Guide to Tooth Replacement | F&H Dental Clinic",
    description:
      "Learn how dental implants work, who may be suitable for them and what to discuss during a dental consultation at F&H Aligners & Implant Dental Clinic in Jamshedpur.",
  },

  "root-canal-treatment-guide": {
    title: "Root Canal Treatment: What Patients Should Know | F&H Dental Clinic",
    description:
      "Learn about root canal treatment, common reasons it may be recommended and what to expect during the process at F&H Dental Clinic in Bistupur, Jamshedpur.",
  },

  "importance-of-regular-dental-checkups": {
    title: "Importance of Regular Dental Checkups | F&H Dental Clinic",
    description:
      "Understand why regular dental checkups matter, what happens during a dental examination and how preventive dental care supports oral health at F&H Dental Clinic in Jamshedpur.",
  },

  "professional-teeth-whitening-guide": {
    title: "Professional Teeth Whitening Guide | F&H Dental Clinic",
    description:
      "Learn about professional teeth whitening, common treatment considerations and how to discuss suitable options with the dental team at F&H Dental Clinic in Bistupur, Jamshedpur.",
  },

  "full-mouth-rehabilitation-guide": {
    title: "Full Mouth Rehabilitation: A Patient Guide | F&H Dental Clinic",
    description:
      "Learn about full mouth rehabilitation, restorative treatment planning and the factors a dentist may consider when assessing your oral health at F&H Dental Clinic in Jamshedpur.",
  },
};

function updateMeta(attribute, key, content) {
  let element = document.head.querySelector(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function updateCanonical(url) {
  let canonical = document.head.querySelector(
    'link[rel="canonical"]'
  );

  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }

  canonical.setAttribute("href", url);
}

function SEO() {
  const location = useLocation();

  useEffect(() => {
    const pathname =
      location.pathname.replace(/\/+$/, "") || "/";

    const segments = pathname.split("/").filter(Boolean);

    let seo = pageSEO[pathname];
    let isKnownPage = Boolean(seo);
    let pageType = "website";

    // Treatment pages
    if (!seo && segments[0] === "treatments" && segments[1]) {
      seo = treatmentSEO[segments[1]];
      isKnownPage = Boolean(seo);
    }

    // Individual blog articles
    if (!seo && segments[0] === "blog" && segments[1]) {
      seo = blogSEO[segments[1]];
      isKnownPage = Boolean(seo);
      pageType = "article";
    }

    // Use default metadata for unknown routes.
    // Unknown routes remain noindex.
    seo = seo || defaultSEO;

    const title = seo.title;
    const description = seo.description;

    // Canonical URL for the current path
    const canonicalURL = `${SITE_URL}${pathname}`;

    // Browser title
    document.title = title;

    // Basic SEO metadata
    updateMeta("name", "description", description);

    updateMeta(
      "name",
      "robots",
      isKnownPage ? "index, follow" : "noindex, follow"
    );

    updateMeta(
      "name",
      "googlebot",
      isKnownPage ? "index, follow" : "noindex, follow"
    );

    // Canonical metadata
    updateCanonical(canonicalURL);

    // Open Graph metadata
    updateMeta("property", "og:title", title);
    updateMeta("property", "og:description", description);
    updateMeta("property", "og:url", canonicalURL);
    updateMeta("property", "og:type", pageType);
    updateMeta("property", "og:image", OG_IMAGE);
    updateMeta(
      "property",
      "og:image:alt",
      "F&H Aligners & Implant Dental Clinic in Bistupur, Jamshedpur"
    );
    updateMeta("property", "og:site_name", "F&H Dental Clinic");
    updateMeta("property", "og:locale", "en_IN");

    // Twitter metadata
    updateMeta("name", "twitter:card", "summary_large_image");
    updateMeta("name", "twitter:title", title);
    updateMeta("name", "twitter:description", description);
    updateMeta("name", "twitter:image", OG_IMAGE);

    // Google Analytics 4 SPA page tracking
    if (typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        page_path: `${pathname}${location.search}`,
        page_title: title,
        page_location: window.location.href,
      });
    }
  }, [location.pathname, location.search]);

  return null;
}

export default SEO;
