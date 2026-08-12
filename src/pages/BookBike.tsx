import BookingForm from "../components/forms/BookingForm";
import Button from "../components/ui/Button";
import PageHero from "../components/ui/PageHero";
import ScrollReveal from "../components/ui/ScrollReveal";
import SectionHeader from "../components/ui/SectionHeader";
import { media } from "../data/siteData";
import { usePageTitle } from "../hooks/usePageTitle";

export default function BookBike() {
  usePageTitle("Book Bike");

  return (
    <>
      <PageHero
        eyebrow="Book Bike"
        title="Reserve your premium ride in one clean request."
        text="Choose a bike or car, your dates, pickup location, and license details. This form is structured for EmailJS integration and can later connect to inventory, authentication, and payment gateways."
        image={media.hero}
      />
      <section className="section">
        <div className="container bookingLayout">
          <div>
            <SectionHeader
              align="left"
              eyebrow="Reservation Form"
              title="Tell us what you need and when."
              text="The ride desk will verify availability, license details, deposit terms, and pickup timing before confirmation."
            />
            <BookingForm />
          </div>
          <aside className="bookingAside" aria-label="Booking requirements">
            <ScrollReveal>
              <h2>Before you submit</h2>
              <ul className="checkList">
                <li>Valid driving license required for the selected vehicle category.</li>
                <li>Refundable security deposit confirmed before pickup.</li>
                <li>Helmets included with bikes; child seats available for cars on request.</li>
                <li>Roadside support and GPS tracking are available on approved routes.</li>
              </ul>
              <Button to="/faqs" variant="outline">Read FAQs</Button>
            </ScrollReveal>
          </aside>
        </div>
      </section>
    </>
  );
}