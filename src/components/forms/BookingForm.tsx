import { Bike, CarFront } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { useBooking } from "../../context/BookingContext";
import { bikes, cars } from "../../data/siteData";
import { submitBookingLead } from "../../services/bookingService";
import type { VehicleKind } from "../../types";
import Button from "../ui/Button";

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function BookingForm() {
  const [searchParams] = useSearchParams();
  const { selection, setSelection } = useBooking();

  const paramType = searchParams.get("type") as VehicleKind | null;
  const paramVehicle = searchParams.get("vehicle") ?? searchParams.get("bike");

  const [vehicleType, setVehicleType] = useState<VehicleKind>(
    () => paramType ?? selection.type,
  );
  const [vehicleSlug, setVehicleSlug] = useState(
    () => paramVehicle ?? selection.slug ?? "",
  );
  const [status, setStatus] = useState<FormStatus>("idle");

  const vehiclesForType = vehicleType === "car" ? cars : bikes;

  const selectedVehicleName = useMemo(
    () => vehiclesForType.find((vehicle) => vehicle.slug === vehicleSlug)?.name ?? "",
    [vehicleSlug, vehiclesForType],
  );

  const switchVehicleType = (type: VehicleKind) => {
    setVehicleType(type);
    setVehicleSlug("");
    setSelection({ type, slug: "" });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set("vehicle_type", vehicleType);
    formData.set("vehicle_name", selectedVehicleName);

    try {
      await submitBookingLead(Object.fromEntries(formData.entries()));
      setStatus("success");
      form.reset();
      setVehicleSlug("");
      setSelection({ type: "bike", slug: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="bookingForm" onSubmit={handleSubmit}>
      <input type="hidden" name="form_name" value="velora_booking_request" />
      <input type="hidden" name="vehicle_type" value={vehicleType} />
      <input type="hidden" name="vehicle_name" value={selectedVehicleName} />

      <div className="vehicleTypeToggle" role="tablist" aria-label="Vehicle type">
        <button
          type="button"
          role="tab"
          aria-selected={vehicleType === "bike"}
          className={vehicleType === "bike" ? "isActive" : ""}
          onClick={() => switchVehicleType("bike")}
        >
          <Bike aria-hidden="true" /> Bike
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={vehicleType === "car"}
          className={vehicleType === "car" ? "isActive" : ""}
          onClick={() => switchVehicleType("car")}
        >
          <CarFront aria-hidden="true" /> Car
        </button>
      </div>

      <div className="formGrid">
        <label>
          <span>Full Name</span>
          <input name="user_name" type="text" placeholder="Your full name" required />
        </label>
        <label>
          <span>Phone</span>
          <input name="user_phone" type="tel" placeholder="+1 555 000 1234" required />
        </label>
        <label>
          <span>Email</span>
          <input name="user_email" type="email" placeholder="you@example.com" required />
        </label>
        <label>
          <span>Vehicle</span>
          <select
            name="vehicle_slug"
            value={vehicleSlug}
            onChange={(event) => {
              setVehicleSlug(event.target.value);
              setSelection({ type: vehicleType, slug: event.target.value });
            }}
            required
          >
            <option value="">Select {vehicleType === "car" ? "a car" : "a bike"}</option>
            {vehiclesForType.map((vehicle) => (
              <option value={vehicle.slug} key={vehicle.slug}>
                {vehicle.name} - {vehicle.category}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Pickup Date</span>
          <input name="pickup_date" type="date" required />
        </label>
        <label>
          <span>Return Date</span>
          <input name="return_date" type="date" required />
        </label>
        <label>
          <span>Estimated KM / Day</span>
          <input name="estimated_km" type="number" min={20} max={300} step={5} placeholder="100" />
        </label>
        <label>
          <span>Pickup Location</span>
          <input name="pickup_location" type="text" placeholder="Preferred branch or hotel" required />
        </label>
        <label>
          <span>License Number</span>
          <input name="license_number" type="text" placeholder="Driving license number" required />
        </label>
        <label>
          <span>Emergency Contact</span>
          <input name="emergency_contact" type="tel" placeholder="Emergency phone number" required />
        </label>
        <label>
          <span>Coupon Code</span>
          <input name="coupon_code" type="text" placeholder="Optional" />
        </label>
        <label className="formWide">
          <span>Special Requests</span>
          <textarea
            name="special_requests"
            rows={5}
            placeholder="Tell us about route plans, luggage, gear, or timing needs."
          />
        </label>
      </div>
      <div className="formFooter">
        <Button type="submit" size="lg" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending Request" : "Submit Booking Request"}
        </Button>
        {status === "success" ? (
          <p className="formSuccess">Request received. The ride desk will confirm availability shortly.</p>
        ) : null}
        {status === "error" ? (
          <p className="formError">Something went wrong. Please try again or call support.</p>
        ) : null}
      </div>
    </form>
  );
}
