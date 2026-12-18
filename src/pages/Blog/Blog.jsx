
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCalendarAlt,
  FaClock,
  FaTooth,
  FaSearch,
} from "react-icons/fa";

import clinicReceptionImage from "../../assets/images/gallery/fh-clinic-reception.png";
import clearAlignersImage from "../../assets/images/blog/Clear Aligners vs Braces.jpeg";
import dentalImplantsImage from "../../assets/images/blog/Dental Implants.jpeg";
import rootCanalImage from "../../assets/images/blog/Root Canal.jpeg";
import regularCheckupImage from "../../assets/images/blog/Regular Dental CheckUp.jpeg";
import teethWhiteningImage from "../../assets/images/blog/Teeth Whitening.jpeg";
import fullMouthRehabilitationImage from "../../assets/images/blog/Full Mouth Rehabitation.jpeg";

import "./Blog.css";

const blogPosts = [
  {
    title: "Clear Aligners vs Braces: Which Is Right for You?",
    slug: "clear-aligners-vs-braces",
    category: "Orthodontics",
    date: "November 23, 2026",
    readTime: "6 min read",
    image: clearAlignersImage,
    excerpt:
      "Understand the differences between clear aligners and traditional braces, including appearance, treatment approach and maintenance.",
    featured: true,
  },
  {
    title: "Dental Implants: A Guide to Replacing Missing Teeth",
    slug: "dental-implants-guide",
    category: "Dental Implants",
    date: "November 26, 2026",
    readTime: "7 min read",
    image: dentalImplantsImage,
    excerpt:
      "Learn how dental implants work, who may be suitable for them and what to discuss with your dentist.",
  },
  {
    title: "Root Canal Treatment: What Patients Should Know",
    slug: "root-canal-treatment-guide",
    category: "General Dentistry",
    date: "November 28, 2026",
    readTime: "5 min read",
    image: rootCanalImage,
    excerpt:
      "Explore why root canal treatment may be recommended and what patients can generally expect.",
  },
  {
    title: "Why Regular Dental Check-ups Matter for Your Oral Health",
    slug: "importance-of-regular-dental-checkups",
    category: "Oral Hygiene",
    date: "November 30, 2026",
    readTime: "4 min read",
    image: regularCheckupImage,
    excerpt:
      "Discover how routine dental visits help monitor your oral health and identify concerns early.",
  },
  {
    title: "Professional Teeth Whitening: What to Expect",
    slug: "professional-teeth-whitening-guide",
    category: "Cosmetic Dentistry",
    date: "December 05, 2026",
    readTime: "5 min read",
    image: teethWhiteningImage,
    excerpt:
      "A helpful introduction to professional teeth whitening, suitability and aftercare.",
  },
  {
    title: "Full Mouth Rehabilitation: Understanding the Treatment",
    slug: "full-mouth-rehabilitation-guide",
    category: "Dental Rehabilitation",
    date: "December 10, 2026",
    readTime: "7 min read",
    image: fullMouthRehabilitationImage,
    excerpt:
      "Understand the purpose of full mouth rehabilitation and why treatment planning is individualised.",
  },
];

const categories = [
  "All",
  "Orthodontics",
  "Dental Implants",
  "General Dentistry",
  "Oral Hygiene",
  "Cosmetic Dentistry",
  "Dental Rehabilitation",
];

function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const featuredPost = blogPosts.find((post) => post.featured);

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      activeCategory === "All" || post.category === activeCategory;

    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      !search ||
      post.title.toLowerCase().includes(search) ||
      post.excerpt.toLowerCase().includes(search) ||
      post.category.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  // Show the featured article only when it matches the active filters.
  const showFeaturedPost =
    featuredPost &&
    filteredPosts.some((post) => post.slug === featuredPost.slug);

  // Do not display the featured article twice in the article grid.
  const displayedPosts = filteredPosts.filter(
    (post) => post.slug !== featuredPost?.slug
  );

  return (
    <main className="blog-page">
      {/* BLOG HERO */}
      <section
        className="blog-hero"
        style={{ backgroundImage: `url(${clinicReceptionImage})` }}
      >
        <div className="blog-hero-overlay" aria-hidden="true"></div>

        <div className="blog-container blog-hero-content">
          <span className="blog-eyebrow">
            F&H ALIGNERS & IMPLANT DENTAL CLINIC
          </span>

          <h1>
            Dental Health Insights
            <span>& Expert Tips</span>
          </h1>

          <p>
            Helpful articles, practical oral hygiene advice and insights
            into modern dental treatments from our dental team in
            Bistupur, Jamshedpur.
          </p>

          <a href="#blog-articles" className="blog-hero-button">
            Explore Articles <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* BLOG INTRO */}
      <section className="blog-intro blog-container">
        <div>
          <span className="blog-section-label">OUR DENTAL BLOG</span>
          <h2>Knowledge for Healthier Smiles</h2>
        </div>

        <p>
          Explore easy-to-understand information about dental treatments,
          preventive care and everyday habits that support oral health.
        </p>
      </section>

      {/* FEATURED ARTICLE */}
      {showFeaturedPost && (
        <section
          className="blog-featured blog-container"
          aria-label="Featured article"
        >
          <div className="blog-featured-image">
            <img
              src={featuredPost.image}
              alt={featuredPost.title}
              width="800"
              height="600"
            />
          </div>

          <div className="blog-featured-content">
            <span className="blog-featured-tag">
              FEATURED ARTICLE
            </span>

            <span className="blog-category">
              {featuredPost.category}
            </span>

            <h2>{featuredPost.title}</h2>

            <p>{featuredPost.excerpt}</p>

            <div className="blog-meta">
              <span>
                <FaCalendarAlt aria-hidden="true" />
                {featuredPost.date}
              </span>

              <span>
                <FaClock aria-hidden="true" />
                {featuredPost.readTime}
              </span>
            </div>

            <Link
              to={`/blog/${featuredPost.slug}`}
              className="blog-read-link"
            >
              Read Featured Article <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      {/* ALL ARTICLES */}
      <section
        className="blog-articles-section"
        id="blog-articles"
      >
        <div className="blog-container">
          <div className="blog-section-heading">
            <span className="blog-section-label">
              LATEST ARTICLES
            </span>

            <h2>Explore Our Dental Guides</h2>
          </div>

          {/* SEARCH AND CATEGORY FILTERS */}
          <div className="blog-toolbar">
            <div className="blog-search">
              <FaSearch aria-hidden="true" />

              <input
                type="search"
                aria-label="Search dental articles"
                placeholder="Search dental articles..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>

            <div
              className="blog-categories"
              aria-label="Filter articles by category"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={
                    activeCategory === category ? "active" : ""
                  }
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* ARTICLE GRID */}
          {displayedPosts.length > 0 ? (
            <div className="blog-grid">
              {displayedPosts.map((post) => (
                <article className="blog-card" key={post.slug}>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="blog-card-image"
                    aria-label={`Read ${post.title}`}
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      width="600"
                      height="400"
                    />

                    <span>{post.category}</span>
                  </Link>

                  <div className="blog-card-content">
                    <div className="blog-meta">
                      <span>
                        <FaCalendarAlt aria-hidden="true" />
                        {post.date}
                      </span>

                      <span>
                        <FaClock aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3>
                      <Link to={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>

                    <p>{post.excerpt}</p>

                    <Link
                      to={`/blog/${post.slug}`}
                      className="blog-read-link"
                    >
                      Read More <FaArrowRight aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="blog-no-results">
              <FaTooth aria-hidden="true" />

              <h3>No articles found</h3>

              <p>
                Try another search term or category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setActiveCategory("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* WHATSAPP CTA */}
      <section className="blog-cta">
        <div className="blog-container">
          <span className="blog-section-label">
            NEED PERSONAL GUIDANCE?
          </span>

          <h2>Have Questions About Your Dental Health?</h2>

          <p>
            Speak with the team at F&H Aligners & Implant Dental Clinic,
            Bistupur, Jamshedpur.
          </p>

          <a
            href="https://wa.me/919122266733"
            target="_blank"
            rel="noopener noreferrer"
            className="blog-cta-button"
          >
            Book a Consultation <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}

export default Blog;
