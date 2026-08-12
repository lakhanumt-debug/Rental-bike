import { CheckCircle2, Star } from "lucide-react";
import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import MasonryGallery from "../components/gallery/MasonryGallery";
import Button from "../components/ui/Button";
import PageHero from "../components/ui/PageHero";
import ScrollReveal from "../components/ui/ScrollReveal";
import SectionHeader from "../components/ui/SectionHeader";
import VehicleCard from "../components/vehicles/VehicleCard";
import { useBooking } from "../context/BookingContext";
import { KM_MAX, KM_MIN, usePricing } from "../context/PricingContext";
import { bikes, cars, media } from "../data/siteData";
import { usePageTitle } from "../hooks/usePageTitle";
import type { VehicleKind, VehicleModel } from "../types";
import { formatCurrency } from "../utils/format";
import { estimateDailyPrice, estimateRentalPrice, getKmPlan } from "../utils/pricing";
import NotFound from "./NotFound";

const fleetByKind: Record<VehicleKind, VehicleModel[]> = {
  bike: bikes,
  car: cars,
};

export default function VehicleDetails({ kind }: { kind: VehicleKind }) {
  const { slug } = useParams();
  const vehicle = fleetByKind[kind].find((item) => item.slug === slug);
  const { setSelection } = useBooking();
  const { kmPerDay, setKmPerDay } = usePricing();
  const relatedVehicles = useMemo(
    () =>
      fleetByKind[kind]
        .filter((item) => item.category === vehicle?.category && item.slug !== vehicle?.slug)
        .slice(0, 3),
    [kind, vehicle],
  );
  usePageTitle(vehicle ? vehicle.name : "Vehicle Not Found");

  if (!vehicle) {
    return <NotFound />;
  }

  const isCar = kind === "car";

  return (
    <>
      <PageHero
        eyebrow={vehicle.category}
        title={vehicle.name}
        text={vehicle.description}
        image={vehicle.image || media.bikesHero}
      />
      <section className="section detailSection">
        <div className="container detailGrid">
          <ScrollReveal className="detailMedia">
            <img src={vehicle.image} alt={vehicle.alt} loading="lazy" />
          </ScrollReveal>
          <ScrollReveal className="detailPanel" delay={0.08}>
            <div className="detailRating">
              <Star aria-hidden="true" /> {vehicle.rating.toFixed(1)} from {vehicle.reviews} verified guests
            </div>
            <h2>
              {formatCurrency(estimateDailyPrice(vehicle, kind, kmPerDay))} <span>est. daily</span>
            </h2>
            <p>{vehicle.description}</p>
            <div className="detailKmRow">
              <div className="detailKmTopline">
                <span>Daily distance</span>
                <strong>{kmPerDay} km/day</strong>
              </div>
              <input
                type="range"
                min={KM_MIN}
                max={KM_MAX}
                step={5}
                value={kmPerDay}
                aria-label="Estimated kilometers per day"
                onChange={(event) => setKmPerDay(Number(event.target.value))}
              />
              <p className="kmBreakdown">
                {getKmPlan(vehicle, kind).freeKmPerDay} km included · +
                ${getKmPlan(vehicle, kind).extraKmRate}/km after ·
                {formatCurrency(estimateRentalPrice(vehicle, kind, kmPerDay, 7), "week")} weekly
              </p>
            </div>
            <div className="detailSpecGrid">
              <span>
                <strong>Engine</strong>
                {vehicle.engine}
              </span>
              <span>
                <strong>Mileage</strong>
                {vehicle.mileage}
              </span>
              <span>
                <strong>Transmission</strong>
                {vehicle.transmission}
              </span>
              <span>
                <strong>Fuel Type</strong>
                {vehicle.fuelType}
              </span>
              {vehicle.seats ? (
                <span>
                  <strong>Seating</strong>
                  {vehicle.seats} seats
                </span>
              ) : null}
            </div>
            <ul className="checkList">
              {vehicle.highlights.map((highlight) => (
                <li key={highlight}>
                  <CheckCircle2 aria-hidden="true" /> {highlight}
                </li>
              ))}
            </ul>
            <div className="buttonGroup">
              <Button
                to={`/book-bike?type=${kind}&vehicle=${vehicle.slug}`}
                size="lg"
                onClick={() => setSelection({ type: kind, slug: vehicle.slug })}
              >
                Book Now
              </Button>
              <Button to={isCar ? "/cars" : "/bikes"} variant="outline" size="lg">
                Back to Fleet
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section sectionAlt">
        <div className="container">
          <SectionHeader eyebrow="Specifications" title="Built for confident rental operations." />
          <div className="specList">
            {vehicle.specs.map((spec) => (
              <div key={spec.label}>
                <span>{spec.label}</span>
                <strong>{spec.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader eyebrow="Details Gallery" title="See the route-ready finish." />
          <MasonryGallery images={vehicle.gallery} />
        </div>
      </section>

      {relatedVehicles.length > 0 ? (
        <section className="section sectionAlt">
          <div className="container">
            <SectionHeader eyebrow="Related Vehicles" title="More options in this category." />
            <div className="bikeGrid bikeGridThree">
              {relatedVehicles.map((related) => (
                <VehicleCard vehicle={related} kind={kind} key={related.slug} />
              ))}
            </div>
            <div className="sectionAction">
              <Link to={isCar ? "/cars" : "/bikes"}>Explore the full fleet</Link>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
