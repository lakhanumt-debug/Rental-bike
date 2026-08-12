import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { VehicleKind } from "../types";

export interface BookingSelection {
  type: VehicleKind;
  slug: string;
}

interface BookingContextValue {
  selection: BookingSelection;
  setSelection: (selection: BookingSelection) => void;
}

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState<BookingSelection>({ type: "bike", slug: "" });

  const value = useMemo(() => ({ selection, setSelection }), [selection]);

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const context = useContext(BookingContext);

  if (!context) {
    throw new Error("useBooking must be used within BookingProvider");
  }

  return context;
}
