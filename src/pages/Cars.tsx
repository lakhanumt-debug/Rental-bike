import PageHero from "../components/ui/PageHero";
import FleetBrowser from "../components/vehicles/FleetBrowser";
import { carCategories, cars, media } from "../data/siteData";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Cars() {
  usePageTitle("Premium Car Fleet");

  return (
    <>
      <PageHero
        eyebrow="Cars"
        title="A premium car fleet for every journey."
        text="Browse verified SUVs, sedans, hatchbacks, luxury cars, electric vehicles, sports coupes, and seven-seat people carriers."
        image={media.carsHero}
      />
      <FleetBrowser kind="car" vehicles={cars} categories={carCategories} />
    </>
  );
}
