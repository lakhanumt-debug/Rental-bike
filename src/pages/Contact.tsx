import MapEmbed from "../components/contact/MapEmbed";
import Button from "../components/ui/Button";
import PageHero from "../components/ui/PageHero";
import ScrollReveal from "../components/ui/ScrollReveal";
import SectionHeader from "../components/ui/SectionHeader";
import { contactCards, media } from "../data/siteData";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Contact() {
  usePageTitle("Contact");

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to the ride desk before you book."
        text="No generic contact form. Reach the team directly, review pickup information, or move straight into the booking flow."
        image={media.contactHero}
      />
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Contact Information Cards"
            title="Direct details for faster coordination."
          />
          <div className="contactGrid">
            {contactCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <ScrollReveal className="contactCard" delay={index * 0.05} key={card.label}>
                  <Icon aria-hidden="true" />
                  <span>{card.label}</span>
                  <strong>{card.value}</strong>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section sectionAlt">
        <div className="container">
          <SectionHeader
            eyebrow="Google Maps Embed"
            title="Find the flagship pickup hub."
            text="Hotel delivery and corporate handovers can be requested in the booking form."
          />
          <MapEmbed />
        </div>
      </section>
      <section className="bookCta bookCtaCompact">
        <div className="container bookCtaInner">
          <h2>Need a bike reserved?</h2>
          <p>Use the booking page to submit your dates, license details, pickup location, and special requests.</p>
          <Button to="/book-bike" size="lg">Book Bike</Button>
        </div>
      </section>
    </>
  );
}