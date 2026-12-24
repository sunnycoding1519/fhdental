
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import FloatingButtons from "./components/FloatingButtons/FloatingButtons";
import ScrollToTop from "./components/ScrollToTop";

import SEO from "./components/SEO";

import Home from "./pages/Home/Home";
import WhyUs from "./pages/WhyUs/WhyUs";
import Services from "./pages/Services/Services";
import Doctor from "./pages/Doctor/Doctor";
import FAQ from "./pages/FAQ/FAQ";
import Contact from "./pages/Contact/Contact";
import Treatment from "./pages/Treatment/Treatment";

// Blog Pages
import Blog from "./pages/Blog/Blog";
import BlogPost from "./pages/Blog/BlogPost";

function NotFound() {
  return (
    <section className="container" style={{ padding: "100px 0", minHeight: "50vh" }}>
      <h1>Page Not Found</h1>
      <p style={{ margin: "16px 0 24px" }}>
        The page you are looking for may have moved or is no longer available.
      </p>
      <Link to="/" style={{ color: "#9b762b", textDecoration: "underline" }}>
        Return to the homepage
      </Link>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <SEO />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />

      <main id="main-content" className="site-main" tabIndex="-1">
      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<WhyUs />} />

        {/* Redirect old About URL */}
        <Route
          path="/WhyUs"
          element={<Navigate to="/about" replace />}
        />

        <Route path="/services" element={<Services />} />
        <Route path="/doctor" element={<Doctor />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />

        {/* Treatment Pages */}
        <Route path="/treatments/:slug" element={<Treatment />} />

        {/* Blog Pages */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />

        {/* Unknown URLs display a not-found page instead of redirecting to Home */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      </main>

      <Footer />
      <FloatingButtons />
    </BrowserRouter>
  );
}

export default App;
