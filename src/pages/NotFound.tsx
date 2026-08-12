import Button from "../components/ui/Button";
import { usePageTitle } from "../hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Page Not Found");

  return (
    <section className="notFoundPage" aria-labelledby="not-found-title">
      <div className="container notFoundInner">
        <p className="eyebrow">404</p>
        <h1 id="not-found-title">This route is off the map.</h1>
        <p>The page you are looking for may have moved, or the ride plan may have expired.</p>
        <div className="buttonGroup">
          <Button to="/">Back Home</Button>
          <Button to="/bikes" variant="outline">Explore Bikes</Button>
        </div>
      </div>
    </section>
  );
}