import { Send } from "lucide-react";
import { FormEvent } from "react";
import { Link } from "react-router-dom";
import { carCategories, categories, footerLinks } from "../../data/siteData";
import Button from "../ui/Button";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
function pagePath(label: string) {
  if (label === "Home") {
    return "/";
  }

  if (label === "Book Bike") {
    return "/book-bike";
  }

  if (label === "FAQs") {
    return "/faqs";
  }

  return `/${label.toLowerCase().replace(/\s+/g, "-")}`;
}

export default function Footer() {
  const handleNewsletter = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <footer className="footer">
      <div className="container footerGrid">
        <div className="footerBrand">
          <Link className="brand brandDark" to="/">
            Rental Point
          </Link>
          <p>
            Premium bike and car rentals for city escapes, scenic touring, and corporate mobility
            programs.
          </p>
          <form className="newsletter" onSubmit={handleNewsletter}>
            <label htmlFor="newsletter-email">Newsletter</label>
            {/* <div>
              <input id="newsletter-email" type="email" placeholder="Email address" required />
              <button type="submit" aria-label="Subscribe to newsletter">
                <Send aria-hidden="true" />
              </button>
            </div> */}
          </form>
        </div>
        <div className="footerColumn">
          <h3>Company</h3>
          {footerLinks.company.map((link) => (
            <Link key={link} to={pagePath(link)}>
              {link}
            </Link>
          ))}
        </div>
        <div className="footerColumn">
          <h3>Quick Links</h3>
          {footerLinks.quickLinks.map((link) => (
            <Link key={link} to={pagePath(link)}>
              {link}
            </Link>
          ))}
        </div>
        <div className="footerColumn">
          <h3>Fleet</h3>
          <div className="footerFleet">
            <div>
              <strong>Bikes</strong>
              {categories.map((category) => (
                <Link key={category.slug} to={`/bikes?category=${category.slug}`}>
                  {category.name}
                </Link>
              ))}
            </div>
            <div>
              <strong>Cars</strong>
              {carCategories.map((category) => (
                <Link key={category.slug} to={`/cars?category=${category.slug}`}>
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="footerColumn">
          <h3>Policies</h3>
          {footerLinks.policies.map((policy) => (
            <a key={policy} href="#policies">
              {policy}
            </a>
          ))}
        </div>
      </div>
      <div className="container footerBottom">
        <p>Copyright 2026 Rental Point. All rights reserved.</p>
        {/* <div className="socialLinks" aria-label="Social links">
          <a href="https://instagram.com" aria-label="Instagram">IG</a>
          <a href="https://facebook.com" aria-label="Facebook">FB</a>
          <a href="https://linkedin.com" aria-label="LinkedIn">IN</a>
          <a href="https://twitter.com" aria-label="Twitter">X</a>
        </div> */}
        <div className="socialLinks" aria-label="Social links">
          <a
            href="https://instagram.com"
            aria-label="Instagram"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram />
          </a>

          <a
            href="https://facebook.com"
            aria-label="Facebook"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebookF />
          </a>

          <a
            href="https://linkedin.com"
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="https://twitter.com"
            aria-label="Twitter"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaTwitter />
          </a>
        </div>
        <Button to="/book-bike" variant="outline" size="sm">
          Book Now
        </Button>
      </div>
    </footer>
  );
}
