import type { VehicleKind, VehicleModel } from "../types";

export interface KmPlan {
  freeKmPerDay: number;
  extraKmRate: number;
}

/**
 * Per-category kilometer plans. The free daily allowance is included in the
 * base rental price; every extra kilometer above it adds `extraKmRate`.
 * Plans are keyed by vehicle category so new fleet entries get a plan for free.
 */
const bikeKmPlans: Record<string, KmPlan> = {
  Scooters: { freeKmPerDay: 120, extraKmRate: 0.25 },
  Sports: { freeKmPerDay: 80, extraKmRate: 0.5 },
  Cruisers: { freeKmPerDay: 100, extraKmRate: 0.4 },
  "Royal Enfield": { freeKmPerDay: 110, extraKmRate: 0.35 },
  Adventure: { freeKmPerDay: 90, extraKmRate: 0.45 },
  Electric: { freeKmPerDay: 70, extraKmRate: 0.2 },
  Luxury: { freeKmPerDay: 80, extraKmRate: 0.6 },
};

const carKmPlans: Record<string, KmPlan> = {
  SUVs: { freeKmPerDay: 90, extraKmRate: 0.45 },
  Sedans: { freeKmPerDay: 100, extraKmRate: 0.4 },
  Hatchbacks: { freeKmPerDay: 120, extraKmRate: 0.3 },
  Luxury: { freeKmPerDay: 70, extraKmRate: 0.85 },
  Electric: { freeKmPerDay: 80, extraKmRate: 0.25 },
  Sports: { freeKmPerDay: 60, extraKmRate: 0.9 },
  "MUV/MPV": { freeKmPerDay: 90, extraKmRate: 0.4 },
};

export function getKmPlan(vehicle: VehicleModel, kind: VehicleKind): KmPlan {
  const plans = kind === "car" ? carKmPlans : bikeKmPlans;

  return plans[vehicle.category] ?? { freeKmPerDay: 100, extraKmRate: 0.4 };
}

/** Extra kilometers per day above the free allowance. */
export function overageKmPerDay(vehicle: VehicleModel, kind: VehicleKind, kmPerDay: number) {
  return Math.max(0, kmPerDay - getKmPlan(vehicle, kind).freeKmPerDay);
}

/** Estimated daily price for a given daily distance. */
export function estimateDailyPrice(
  vehicle: VehicleModel,
  kind: VehicleKind,
  kmPerDay: number,
) {
  const plan = getKmPlan(vehicle, kind);
  const overage = Math.max(0, kmPerDay - plan.freeKmPerDay);

  return Math.round(vehicle.dailyPrice + overage * plan.extraKmRate);
}

/** Estimated price for 1, 7, or 30 days using the matching base rate. */
export function estimateRentalPrice(
  vehicle: VehicleModel,
  kind: VehicleKind,
  kmPerDay: number,
  days: 1 | 7 | 30,
) {
  const plan = getKmPlan(vehicle, kind);
  const base = days === 7 ? vehicle.weeklyPrice : days === 30 ? vehicle.monthlyPrice : vehicle.dailyPrice;
  const overage = Math.max(0, kmPerDay - plan.freeKmPerDay);

  return Math.round(base + overage * plan.extraKmRate * days);
}
