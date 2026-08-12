import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

interface PricingContextValue {
  /** Kilometers per day the user plans to ride/drive. */
  kmPerDay: number;
  setKmPerDay: (km: number) => void;
}

const PricingContext = createContext<PricingContextValue | undefined>(undefined);

export const DEFAULT_KM_PER_DAY = 100;
export const KM_MIN = 20;
export const KM_MAX = 300;

export function PricingProvider({ children }: { children: ReactNode }) {
  const [kmPerDay, setKmPerDay] = useState(DEFAULT_KM_PER_DAY);

  const value = useMemo(() => ({ kmPerDay, setKmPerDay }), [kmPerDay]);

  return <PricingContext.Provider value={value}>{children}</PricingContext.Provider>;
}

export function usePricing() {
  const context = useContext(PricingContext);

  if (!context) {
    throw new Error("usePricing must be used within PricingProvider");
  }

  return context;
}
