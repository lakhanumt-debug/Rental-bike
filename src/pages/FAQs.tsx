import Accordion from "../components/ui/Accordion";
import Button from "../components/ui/Button";
import PageHero from "../components/ui/PageHero";
import SectionHeader from "../components/ui/SectionHeader";
import { faqItems, media } from "../data/siteData";
import { usePageTitle } from "../hooks/usePageTitle";

export default function FAQs() {
  usePageTitle("FAQs");

  return (
    <>
      <PageHero
        eyebrow="FAQs"
        title="Clear answers before you reserve."
        text="Review rental documents, deposits, extensions, fuel terms, helmets, breakdown support, and corporate booking options."
        image={media.aboutHero}
      />
      <section className="section">
        <div className="container splitSection splitSectionNarrow">
          <SectionHeader
            align="left"
            eyebrow="Animated Accordion"
            title="Booking questions, answered with transparency."
            text="If anything is still unclear, the ride desk can help before you submit your request."
          />
          <Accordion items={faqItems} />
        </div>
      </section>
      <section className="bookCta bookCtaCompact">
        <div className="container bookCtaInner">
          <h2>Ready to book after reading the FAQs?</h2>
          <p>Submit your bike, dates, pickup location, and license number in a single request.</p>
          <Button to="/book-bike" size="lg">Book Bike</Button>
        </div>
      </section>
    </>
  );
}