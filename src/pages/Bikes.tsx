import PageHero from "../components/ui/PageHero";
import FleetBrowser from "../components/vehicles/FleetBrowser";
import { bikes, categories, media } from "../data/siteData";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Bikes() {
  usePageTitle("Premium Bike Fleet");

  return (
    <>
      <PageHero
        eyebrow="Bikes"
        title="A premium fleet for every riding style."
        text="Browse verified scooters, sports bikes, cruisers, Royal Enfield classics, adventure models, electric rides, and luxury touring machines."
        image={media.bikesHero}
      />
      <FleetBrowser kind="bike" vehicles={bikes} categories={categories} />
    </>
  );
}
