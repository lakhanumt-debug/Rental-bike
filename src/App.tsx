import { BrowserRouter } from "react-router-dom";
import { BookingProvider } from "./context/BookingContext";
import { PricingProvider } from "./context/PricingContext";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  return (
    <BookingProvider>
      <PricingProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </PricingProvider>
    </BookingProvider>
  );
}
