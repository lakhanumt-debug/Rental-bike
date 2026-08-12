import { AnimatePresence, motion } from "framer-motion";
import { Bike, CarFront } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { bikes, carCategories, cars, categories } from "../../data/siteData";
import type { VehicleKind } from "../../types";
import FeaturedVehicleSlider from "./FeaturedVehicleSlider";

export default function FleetShowcase() {
  const [activeTab, setActiveTab] = useState<VehicleKind>("bike");

  const isBike = activeTab === "bike";
  const vehicles = isBike ? bikes : cars;
  const categoryItems = isBike ? categories : carCategories;
  const basePath = isBike ? "/bikes" : "/cars";

  return (
    <div className="fleetShowcase">
      <div className="fleetTabs" role="tablist" aria-label="Fleet type">
        <button
          type="button"
          role="tab"
          aria-selected={isBike}
          className={isBike ? "isActive" : ""}
          onClick={() => setActiveTab("bike")}
        >
          <Bike aria-hidden="true" /> Bikes
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={!isBike}
          className={!isBike ? "isActive" : ""}
          onClick={() => setActiveTab("car")}
        >
          <CarFront aria-hidden="true" /> Cars
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <FeaturedVehicleSlider vehicles={vehicles.slice(0, 6)} kind={activeTab} />
          <div className="fleetPills" aria-label={`${activeTab} categories`}>
            {categoryItems.map((category) => {
              const Icon = category.icon;

              return (
                <Link key={category.slug} to={`${basePath}?category=${category.slug}`}>
                  <Icon aria-hidden="true" /> {category.name}
                </Link>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
