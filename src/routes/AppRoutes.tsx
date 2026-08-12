import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

const Home = lazy(() => import("../pages/Home"));
const Bikes = lazy(() => import("../pages/Bikes"));
const Cars = lazy(() => import("../pages/Cars"));
const VehicleDetails = lazy(() => import("../pages/VehicleDetails"));
const Pricing = lazy(() => import("../pages/Pricing"));
const About = lazy(() => import("../pages/About"));
const Gallery = lazy(() => import("../pages/Gallery"));
const FAQs = lazy(() => import("../pages/FAQs"));
const Contact = lazy(() => import("../pages/Contact"));
const BookBike = lazy(() => import("../pages/BookBike"));
const NotFound = lazy(() => import("../pages/NotFound"));

function RouteLoader() {
  return (
    <div className="routeLoader" role="status" aria-live="polite">
      <span />
      Loading Rental Point
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="bikes" element={<Bikes />} />
          <Route path="bikes/:slug" element={<VehicleDetails kind="bike" />} />
          <Route path="cars" element={<Cars />} />
          <Route path="cars/:slug" element={<VehicleDetails kind="car" />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="about" element={<About />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="faqs" element={<FAQs />} />
          <Route path="contact" element={<Contact />} />
          <Route path="book-bike" element={<BookBike />} />
          <Route path="book-car" element={<BookBike />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
