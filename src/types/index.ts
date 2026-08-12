import type { LucideIcon } from "lucide-react";

export type BikeCategory =
  | "Scooters"
  | "Sports"
  | "Cruisers"
  | "Royal Enfield"
  | "Adventure"
  | "Electric"
  | "Luxury";

export type CarCategory =
  | "SUVs"
  | "Sedans"
  | "Hatchbacks"
  | "Luxury"
  | "Electric"
  | "Sports"
  | "MUV/MPV";

export type VehicleKind = "bike" | "car";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface VehicleModel {
  id: number;
  slug: string;
  name: string;
  category: string;
  engine: string;
  mileage: string;
  transmission: string;
  fuelType: string;
  seats?: number;
  dailyPrice: number;
  weeklyPrice: number;
  monthlyPrice: number;
  rating: number;
  reviews: number;
  image: string;
  alt: string;
  description: string;
  highlights: string[];
  specs: Array<{ label: string; value: string }>;
  gallery: GalleryImage[];
}

export type BikeModel = VehicleModel;
export type CarModel = VehicleModel;

export interface CategoryItem {
  name: string;
  slug: string;
  description: string;
  icon: LucideIcon;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface PackageItem {
  name: string;
  price: string;
  frequency: string;
  description: string;
  features: string[];
  accent: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}