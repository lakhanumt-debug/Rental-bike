import { Gauge, RotateCcw, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { KM_MAX, KM_MIN, usePricing } from "../../context/PricingContext";
import type { CategoryItem, VehicleKind, VehicleModel } from "../../types";
import { estimateDailyPrice } from "../../utils/pricing";
import ScrollReveal from "../ui/ScrollReveal";
import SectionHeader from "../ui/SectionHeader";
import VehicleCard from "./VehicleCard";

const FUEL_TYPES = ["Petrol", "Diesel", "Electric", "Hybrid"];
const TRANSMISSIONS = ["Automatic", "Manual"];
const SEAT_OPTIONS = [4, 5, 7];

type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

function transmissionLabel(transmission: string) {
  return transmission.toLowerCase().includes("manual") ? "Manual" : "Automatic";
}

export default function FleetBrowser({
  kind,
  vehicles,
  categories,
}: {
  kind: VehicleKind;
  vehicles: VehicleModel[];
  categories: CategoryItem[];
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { kmPerDay, setKmPerDay } = usePricing();
  const selectedCategory = searchParams.get("category") ?? "all";

  const priceBounds = useMemo(
    () => Math.max(50, Math.ceil(Math.max(...vehicles.map((vehicle) => vehicle.dailyPrice)) / 50) * 50),
    [vehicles],
  );

  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(priceBounds);
  const [fuelTypes, setFuelTypes] = useState<string[]>([]);
  const [transmissions, setTransmissions] = useState<string[]>([]);
  const [seats, setSeats] = useState<number[]>([]);
  const [sort, setSort] = useState<SortOption>("featured");

  const activeFilterCount =
    (selectedCategory !== "all" ? 1 : 0) +
    (minPrice > 0 || maxPrice < priceBounds ? 1 : 0) +
    fuelTypes.length +
    transmissions.length +
    seats.length;

  const filteredVehicles = useMemo(() => {
    const matching = vehicles.filter((vehicle) => {
      if (selectedCategory !== "all") {
        const categorySlug = categories.find((category) => category.name === vehicle.category)?.slug;
        if (categorySlug !== selectedCategory) {
          return false;
        }
      }

      const estimated = estimateDailyPrice(vehicle, kind, kmPerDay);
      if (estimated < minPrice || estimated > maxPrice) {
        return false;
      }

      if (fuelTypes.length > 0 && !fuelTypes.includes(vehicle.fuelType)) {
        return false;
      }

      if (transmissions.length > 0 && !transmissions.includes(transmissionLabel(vehicle.transmission))) {
        return false;
      }

      if (seats.length > 0 && (vehicle.seats === undefined || !seats.includes(vehicle.seats))) {
        return false;
      }

      return true;
    });

    switch (sort) {
      case "price-asc":
        return [...matching].sort(
          (a, b) => estimateDailyPrice(a, kind, kmPerDay) - estimateDailyPrice(b, kind, kmPerDay),
        );
      case "price-desc":
        return [...matching].sort(
          (a, b) => estimateDailyPrice(b, kind, kmPerDay) - estimateDailyPrice(a, kind, kmPerDay),
        );
      case "rating":
        return [...matching].sort((a, b) => b.rating - a.rating);
      default:
        return matching;
    }
  }, [categories, fuelTypes, kind, kmPerDay, maxPrice, minPrice, seats, selectedCategory, sort, transmissions, vehicles]);

  const handleCategoryChange = (category: string) => {
    if (category === "all") {
      setSearchParams({});
      return;
    }

    setSearchParams({ category });
  };

  const toggleStringValue = (list: string[], value: string) =>
    list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

  const toggleNumberValue = (list: number[], value: number) =>
    list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

  const resetFilters = () => {
    setSearchParams({});
    setMinPrice(0);
    setMaxPrice(priceBounds);
    setFuelTypes([]);
    setTransmissions([]);
    setSeats([]);
    setSort("featured");
  };

  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Choose Your Category"
          title="Filter by the vehicle you want today."
        />

        {/* Kilometer control — live pricing across the fleet */}
        <div className="kmControlCard">
          <div className="kmControlHeader">
            <div className="kmControlTitle">
              <Gauge aria-hidden="true" />
              <div>
                <strong>Daily Distance</strong>
                <span>Prices update live based on extra-kilometer rates.</span>
              </div>
            </div>
            <div className="kmControlValue">{kmPerDay} km/day</div>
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
          <div className="kmControlScale">
            <span>{KM_MIN} km</span>
            <span>{KM_MAX} km</span>
          </div>
        </div>

        {/* Filter panel */}
        <div className="fleetFilters">
          <div className="filterGroup">
            <span className="filterLabel">Category</span>
            <div className="chipRow chipRowWide">
              <button
                type="button"
                className={selectedCategory === "all" ? "chip isActive" : "chip"}
                aria-pressed={selectedCategory === "all"}
                onClick={() => handleCategoryChange("all")}
              >
                All
              </button>
              {categories.map((category) => (
                <button
                  key={category.slug}
                  type="button"
                  className={selectedCategory === category.slug ? "chip isActive" : "chip"}
                  aria-pressed={selectedCategory === category.slug}
                  onClick={() => handleCategoryChange(category.slug)}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          <div className="filterGroup">
            <span className="filterLabel">
              <SlidersHorizontal aria-hidden="true" /> Price / day
            </span>
            <div className="rangeRow">
              <input
                type="range"
                min={0}
                max={priceBounds}
                step={5}
                value={minPrice}
                aria-label="Minimum daily price"
                onChange={(event) => setMinPrice(Math.min(Number(event.target.value), maxPrice))}
              />
              <input
                type="range"
                min={0}
                max={priceBounds}
                step={5}
                value={maxPrice}
                aria-label="Maximum daily price"
                onChange={(event) => setMaxPrice(Math.max(Number(event.target.value), minPrice))}
              />
            </div>
            <span className="rangeValues">
              ${minPrice} — ${maxPrice}
            </span>
          </div>

          <div className="filterGroup">
            <span className="filterLabel">Fuel</span>
            <div className="chipRow">
              {FUEL_TYPES.map((fuel) => (
                <button
                  key={fuel}
                  type="button"
                  className={fuelTypes.includes(fuel) ? "chip isActive" : "chip"}
                  aria-pressed={fuelTypes.includes(fuel)}
                  onClick={() => setFuelTypes((list) => toggleStringValue(list, fuel))}
                >
                  {fuel}
                </button>
              ))}
            </div>
          </div>

          <div className="filterGroup">
            <span className="filterLabel">Transmission</span>
            <div className="chipRow">
              {TRANSMISSIONS.map((transmission) => (
                <button
                  key={transmission}
                  type="button"
                  className={transmissions.includes(transmission) ? "chip isActive" : "chip"}
                  aria-pressed={transmissions.includes(transmission)}
                  onClick={() => setTransmissions((list) => toggleStringValue(list, transmission))}
                >
                  {transmission}
                </button>
              ))}
            </div>
          </div>

          {kind === "car" ? (
            <div className="filterGroup">
              <span className="filterLabel">Seats</span>
              <div className="chipRow">
                {SEAT_OPTIONS.map((seat) => (
                  <button
                    key={seat}
                    type="button"
                    className={seats.includes(seat) ? "chip isActive" : "chip"}
                    aria-pressed={seats.includes(seat)}
                    onClick={() => setSeats((list) => toggleNumberValue(list, seat))}
                  >
                    {seat} seats
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="filterGroup">
            <span className="filterLabel">Sort</span>
            <select
              className="sortSelect"
              value={sort}
              aria-label="Sort vehicles"
              onChange={(event) => setSort(event.target.value as SortOption)}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="filterSummary">
          <span>
            {filteredVehicles.length} {filteredVehicles.length === 1 ? "vehicle" : "vehicles"} match
          </span>
          {activeFilterCount > 0 ? (
            <button type="button" onClick={resetFilters}>
              <RotateCcw aria-hidden="true" /> Reset filters ({activeFilterCount})
            </button>
          ) : null}
        </div>

        {filteredVehicles.length > 0 ? (
          <div className="bikeGrid">
            {filteredVehicles.map((vehicle, index) => (
              <ScrollReveal key={vehicle.slug} delay={index * 0.04}>
                <VehicleCard vehicle={vehicle} kind={kind} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="emptyState">
            <h3>No vehicles match those filters.</h3>
            <p>Try widening the price range, lowering the daily distance, or clearing some filters.</p>
            <button type="button" className="btn btn-outline" onClick={resetFilters}>
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
