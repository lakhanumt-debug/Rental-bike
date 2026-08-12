import { motion } from "framer-motion";
import { CheckCircle2, Star } from "lucide-react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import MapEmbed from "../components/contact/MapEmbed";
import MasonryGallery from "../components/gallery/MasonryGallery";
import Accordion from "../components/ui/Accordion";
import AnimatedCounter from "../components/ui/AnimatedCounter";
import Button from "../components/ui/Button";
import ScrollReveal from "../components/ui/ScrollReveal";
import SectionHeader from "../components/ui/SectionHeader";
import FleetShowcase from "../components/vehicles/FleetShowcase";
import {
  destinations,
  faqItems,
  fleetStats,
  galleryImages,
  heroStats,
  media,
  packages,
  processSteps,
  testimonials,
  trustedBrands,
  whyFeatures,
} from "../data/siteData";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Home() {
  usePageTitle("Premium Bike & Car Rentals");

  return (
    <>
      <section className="heroSection" aria-labelledby="hero-title">
        <img
          className="heroImage"
          src={media.hero}
          alt="Motorcyclist riding through a scenic mountain road"
          loading="eager"
        />
        <div className="heroShade" />
        <motion.span
          className="heroGlow heroGlowOne"
          animate={{ y: [0, -24, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.span
          className="heroGlow heroGlowTwo"
          animate={{ y: [0, 20, 0], x: [0, -14, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <div className="container heroContent">
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="heroCopy"
          >
            <p className="heroBrand">Rental Point</p>
            <h1 id="hero-title">Ride Without Limits</h1>
            <p>Premium Bike & Car Rentals for Every Adventure.</p>
            <div className="buttonGroup">
              <Button to="/book-bike" size="lg">
                Book Your Ride
              </Button>
              <Button to="/bikes" variant="outline" size="lg">
                Explore Fleet
              </Button>
            </div>
            <div className="heroStats" aria-label="Rental Point statistics">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <strong>
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="trustedSection" aria-label="Trusted by partners">
        <div className="container trustedInner">
          <p>Trusted by ride programs, hotels, and executive teams</p>
          <div>{trustedBrands.map((brand) => <span key={brand}>{brand}</span>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Featured Fleet"
            title="Bikes and cars, one premium standard."
            text="Browse premium two-wheelers and four-wheelers tuned for city commutes, weekend escapes, touring days, and executive arrivals."
          />
          <FleetShowcase />
        </div>
      </section>

      <section className="section">
        <div className="container splitSection">
          <SectionHeader
            align="left"
            eyebrow="Why Choose Us"
            title="A premium rental operation, not a parking-lot handover."
            text="Velora combines fleet quality, safety assurance, and concierge-grade rider support into one seamless rental experience."
          />
          <div className="featureGrid">
            {whyFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <ScrollReveal className="featureLine" delay={index * 0.03} key={feature.title}>
                  <Icon aria-hidden="true" />
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section sectionDark">
        <div className="container">
          <SectionHeader
            eyebrow="How It Works"
            title="From selection to return in seven clean steps."
            text="Designed to keep the booking flow simple now and backend-ready later."
          />
          <div className="processTimeline">
            {processSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <ScrollReveal className="processStep" delay={index * 0.05} key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <Icon aria-hidden="true" />
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Rental Packages"
            title="Plans for daily freedom and managed fleets."
            text="Transparent packages can connect directly to payment, inventory, and verification systems later."
          />
          <div className="packageGrid">
            {packages.map((plan, index) => (
              <ScrollReveal className={`packageCard package-${plan.accent}`} delay={index * 0.06} key={plan.name}>
                <div>
                  <span>{plan.name}</span>
                  <h3>{plan.price}</h3>
                  <p>{plan.frequency}</p>
                </div>
                <p>{plan.description}</p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <CheckCircle2 aria-hidden="true" /> {feature}
                    </li>
                  ))}
                </ul>
                <Button to="/pricing" variant={index === 1 ? "secondary" : "outline"}>
                  View Package
                </Button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section sectionAlt">
        <div className="container">
          <SectionHeader
            eyebrow="Popular Destinations"
            title="Routes chosen for ride quality, scenery, and support access."
          />
          <div className="destinationGrid">
            {destinations.map((destination, index) => (
              <ScrollReveal className="destinationPanel" delay={index * 0.08} key={destination.title}>
                <img src={destination.image} alt={destination.title} loading="lazy" />
                <div>
                  <h3>{destination.title}</h3>
                  <p>{destination.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section statsSection">
        <div className="container statsGrid">
          {fleetStats.map((stat) => (
            <ScrollReveal className="statBlock" key={stat.label}>
              <strong>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </strong>
              <span>{stat.label}</span>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Testimonials" title="Loved by riders who notice the details." />
          <Swiper
            className="testimonialSwiper"
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={24}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4400, disableOnInteraction: false }}
            breakpoints={{ 900: { slidesPerView: 2 } }}
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.name}>
                <article className="testimonialCard">
                  <div className="stars" aria-label={`${testimonial.rating} star rating`}>
                    {Array.from({ length: testimonial.rating }).map((_, index) => (
                      <Star key={index} aria-hidden="true" />
                    ))}
                  </div>
                  <p>{testimonial.quote}</p>
                  <div className="testimonialAuthor">
                    <img src={testimonial.photo} alt={testimonial.name} loading="lazy" />
                    <div>
                      <strong>{testimonial.name}</strong>
                      <span>{testimonial.role}</span>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="section sectionAlt">
        <div className="container">
          <SectionHeader
            eyebrow="Gallery Preview"
            title="A visual standard worthy of the roads ahead."
          />
          <MasonryGallery images={galleryImages} previewCount={6} />
          <div className="sectionAction">
            <Button to="/gallery" variant="secondary">
              Open Full Gallery
            </Button>
          </div>
        </div>
      </section>

      <section className="section faqPreview">
        <div className="container splitSection splitSectionNarrow">
          <SectionHeader
            align="left"
            eyebrow="FAQ"
            title="Everything important before pickup."
            text="Clear policies, flexible extensions, and support expectations before you ride."
          />
          <Accordion items={faqItems.slice(0, 5)} />
        </div>
      </section>

      <section className="bookCta">
        <div className="container bookCtaInner">
          <ScrollReveal>
            <p className="eyebrow eyebrowLight">Book Ride CTA</p>
            <h2>Reserve a premium ride before your route disappears.</h2>
            <p>
              Choose your bike or car, dates, pickup location, and license details in one
              EmailJS-ready request flow.
            </p>
            <div className="buttonGroup">
              <Button to="/book-bike" size="lg">
                Start Booking
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                Talk to Ride Desk
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section mapSection">
        <div className="container">
          <SectionHeader
            eyebrow="Google Map"
            title="Pickup from our flagship city hub."
            text="Hotel handovers and corporate delivery windows can be coordinated during booking."
          />
          <MapEmbed />
        </div>
      </section>
    </>
  );
}
