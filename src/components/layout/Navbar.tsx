import { AnimatePresence, motion } from "framer-motion";
import { Bike, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { carCategories, categories } from "../../data/siteData";
import { cn } from "../../utils/cn";
import Button from "../ui/Button";
import MegaMenu from "./MegaMenu";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Pricing", path: "/pricing" },
  { label: "About", path: "/about" },
  { label: "Gallery", path: "/gallery" },
  { label: "FAQs", path: "/faqs" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isBikesMegaOpen, setIsBikesMegaOpen] = useState(false);
  const [isCarsMegaOpen, setIsCarsMegaOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const isHome = location.pathname === "/";
  const isTransparent = isHome && !isScrolled && !isMobileOpen;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsBikesMegaOpen(false);
    setIsCarsMegaOpen(false);
    setIsMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle("menuOpen", isMobileOpen);

    return () => document.body.classList.remove("menuOpen");
  }, [isMobileOpen]);

  return (
    <header className={cn("navbar", isTransparent && "navbarTransparent", isScrolled && "navbarScrolled")}>
      <div className="container navInner">
        <Link className="brand" to="/" aria-label="Rental Point home">
          <span className="brandMark">
            <Bike aria-hidden="true" />
          </span>
          <span>Rental Point</span>
        </Link>

        <nav className="desktopNav" aria-label="Primary navigation">
          <div
            className="navMega"
            onMouseEnter={() => setIsBikesMegaOpen(true)}
            onMouseLeave={() => setIsBikesMegaOpen(false)}
          >
            <button
              type="button"
              className={cn("navLink navMegaButton", location.pathname.startsWith("/bikes") && "isActive")}
              aria-expanded={isBikesMegaOpen}
              onClick={() => setIsBikesMegaOpen((open) => !open)}
            >
              Bikes <ChevronDown aria-hidden="true" />
            </button>
            <AnimatePresence>
              {isBikesMegaOpen ? (
                <MegaMenu
                  categories={categories}
                  basePath="/bikes"
                  introTitle="Choose by ride style"
                  introText="Browse scooters, sports, cruisers, electric rides, luxury bikes, and guided adventure-ready machines."
                  ctaLabel="View All Bikes"
                />
              ) : null}
            </AnimatePresence>
          </div>
          <div
            className="navMega"
            onMouseEnter={() => setIsCarsMegaOpen(true)}
            onMouseLeave={() => setIsCarsMegaOpen(false)}
          >
            <button
              type="button"
              className={cn("navLink navMegaButton", location.pathname.startsWith("/cars") && "isActive")}
              aria-expanded={isCarsMegaOpen}
              onClick={() => setIsCarsMegaOpen((open) => !open)}
            >
              Cars <ChevronDown aria-hidden="true" />
            </button>
            <AnimatePresence>
              {isCarsMegaOpen ? (
                <MegaMenu
                  categories={carCategories}
                  basePath="/cars"
                  introTitle="Choose by journey style"
                  introText="Browse SUVs, sedans, hatchbacks, luxury cars, electric vehicles, sports coupes, and seven-seat people carriers."
                  ctaLabel="View All Cars"
                />
              ) : null}
            </AnimatePresence>
          </div>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) => (isActive ? "navLink isActive" : "navLink")}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navActions">
          <Button to="/book-bike" size="sm" className="navBookButton">
            Book Now
          </Button>
          <button
            className="mobileToggle"
            type="button"
            aria-label={isMobileOpen ? "Close mobile menu" : "Open mobile menu"}
            aria-expanded={isMobileOpen}
            onClick={() => setIsMobileOpen((open) => !open)}
          >
            {isMobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileOpen ? (
          <motion.nav
            className="mobileMenu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.26 }}
          >
            <Link to="/bikes">Bikes</Link>
            <Link to="/cars">Cars</Link>
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path}>
                {link.label}
              </Link>
            ))}
            <div className="mobileCategoryGrid">
              {categories.map((category) => (
                <Link key={category.slug} to={`/bikes?category=${category.slug}`}>
                  {category.name}
                </Link>
              ))}
              {carCategories.map((category) => (
                <Link key={category.slug} to={`/cars?category=${category.slug}`}>
                  {category.name}
                </Link>
              ))}
            </div>
            <Button to="/book-bike" size="lg">
              Book Now
            </Button>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
