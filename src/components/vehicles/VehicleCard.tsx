import { Fuel, Gauge, Star, Waypoints } from "lucide-react";
import { Link } from "react-router-dom";
import { useBooking } from "../../context/BookingContext";
import { usePricing } from "../../context/PricingContext";
import type { VehicleKind, VehicleModel } from "../../types";
import { formatCurrency } from "../../utils/format";
import { estimateDailyPrice, getKmPlan } from "../../utils/pricing";
import Button from "../ui/Button";

export default function VehicleCard({
  vehicle,
  kind,
}: {
  vehicle: VehicleModel;
  kind: VehicleKind;
}) {
  const { setSelection } = useBooking();
  const { kmPerDay } = usePricing();
  const detailsPath = kind === "car" ? `/cars/${vehicle.slug}` : `/bikes/${vehicle.slug}`;
  const bookPath = `/book-bike?type=${kind}&vehicle=${vehicle.slug}`;
  const plan = getKmPlan(vehicle, kind);
  const daily = estimateDailyPrice(vehicle, kind, kmPerDay);

  return (
    <article className="bikeCard">
      <Link className="bikeCardMedia" to={detailsPath} aria-label={`View details for ${vehicle.name}`}>
        <img src={vehicle.image} alt={vehicle.alt} loading="lazy" />
      </Link>
      <div className="bikeCardBody">
        <div className="bikeCardTopline">
          <span>
            {vehicle.category}
            {vehicle.seats ? ` · ${vehicle.seats} seats` : ""}
          </span>
          <span className="rating">
            <Star aria-hidden="true" /> {vehicle.rating.toFixed(1)}
          </span>
        </div>
        <h3>{vehicle.name}</h3>
        <div className="bikeSpecs" aria-label={`${vehicle.name} specifications`}>
          <span>
            <Gauge aria-hidden="true" /> {vehicle.engine}
          </span>
          <span>
            <Waypoints aria-hidden="true" /> {vehicle.mileage}
          </span>
          <span>
            <Fuel aria-hidden="true" /> {vehicle.fuelType}
          </span>
          <span>{vehicle.transmission}</span>
        </div>
        <div className="bikeCardFooter">
          <div>
            <span className="priceLabel">
              Est. daily · {plan.freeKmPerDay} km incl.
            </span>
            <strong>{formatCurrency(daily)}</strong>
            <span className="kmNote">
              +${plan.extraKmRate}/km after {plan.freeKmPerDay} km/day
            </span>
          </div>
          <div className="bikeCardActions">
            <Button
              to={bookPath}
              size="sm"
              onClick={() => setSelection({ type: kind, slug: vehicle.slug })}
            >
              Book Now
            </Button>
            <Button to={detailsPath} variant="outline" size="sm">
              View Details
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
