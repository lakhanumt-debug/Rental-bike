import {
  BadgeCheck,
  BatteryCharging,
  Bike as BikeIcon,
  BriefcaseBusiness,
  CalendarCheck,
  Car,
  CarFront,
  Clock3,
  Gauge,
  Headphones,
  HeartHandshake,
  MapPinned,
  Navigation,
  Route,
  ShieldCheck,
  Sparkles,
  Star,
  UploadCloud,
  Users,
  WalletCards,
  Wrench,
  Zap,
} from "lucide-react";
import type {
  BikeModel,
  CarModel,
  CategoryItem,
  FAQItem,
  FeatureItem,
  GalleryImage,
  PackageItem,
  VehicleModel,
} from "../types";

export const media = {
  hero:
    "https://images.pexels.com/photos/2965353/pexels-photo-2965353.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920",
  bikesHero:
    "https://images.pexels.com/photos/30445392/pexels-photo-30445392.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600",
  carsHero:
    "https://images.pexels.com/photos/16605191/pexels-photo-16605191.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600",
  aboutHero:
    "https://images.pexels.com/photos/11536984/pexels-photo-11536984.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600",
  galleryHero:
    "https://images.pexels.com/photos/4922616/pexels-photo-4922616.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600",
  contactHero:
    "https://images.pexels.com/photos/32678623/pexels-photo-32678623.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600",
  team:
    "https://images.pexels.com/photos/3817913/pexels-photo-3817913.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600",
};

const sharedGallery: GalleryImage[] = [
  {
    id: "mountain-pass",
    src: "https://images.pexels.com/photos/5015285/pexels-photo-5015285.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Motorcycle parked on a mountain cliff",
    caption: "Summit checkpoints curated for adventure routes",
  },
  {
    id: "italian-road",
    src: "https://images.pexels.com/photos/2965353/pexels-photo-2965353.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Rider on a premium motorcycle through a scenic valley",
    caption: "Premium rides prepared for long scenic escapes",
  },
  {
    id: "electric-line",
    src: "https://images.pexels.com/photos/35748860/pexels-photo-35748860.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Electric scooters parked in a city lane",
    caption: "Electric mobility for efficient city plans",
  },
  {
    id: "showroom-ducati",
    src: "https://images.pexels.com/photos/30445392/pexels-photo-30445392.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Premium motorcycle in a modern showroom",
    caption: "Showroom-grade checks before every pickup",
  },
  {
    id: "rider-sunset",
    src: "https://images.pexels.com/photos/4922629/pexels-photo-4922629.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Motorcyclist overlooking mountains at sunset",
    caption: "Weekend ride plans designed around freedom",
  },
  {
    id: "group-ride",
    src: "https://images.pexels.com/photos/17095636/pexels-photo-17095636.png?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Three motorcyclists riding on an open highway",
    caption: "Group packages with support-ready itineraries",
  },
  {
    id: "chrome-detail",
    src: "https://images.pexels.com/photos/26655306/pexels-photo-26655306.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Chrome motorcycle engine detail",
    caption: "Every detail inspected by certified technicians",
  },
  {
    id: "heritage-ride",
    src: "https://images.pexels.com/photos/2382158/pexels-photo-2382158.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Royal Enfield rider in an open field",
    caption: "Heritage machines for timeless road culture",
  },
];

export const galleryImages = sharedGallery;

export const categories: CategoryItem[] = [
  {
    name: "Scooters",
    slug: "scooters",
    description: "Lightweight city rentals with effortless parking.",
    icon: BikeIcon,
  },
  {
    name: "Sports",
    slug: "sports",
    description: "Track-inspired performance for open-road momentum.",
    icon: Gauge,
  },
  {
    name: "Cruisers",
    slug: "cruisers",
    description: "Low-slung comfort for relaxed highway miles.",
    icon: Route,
  },
  {
    name: "Royal Enfield",
    slug: "royal-enfield",
    description: "Modern classics with signature touring character.",
    icon: Star,
  },
  {
    name: "Adventure",
    slug: "adventure",
    description: "Tall stance, luggage support, and dual-road confidence.",
    icon: MapPinned,
  },
  {
    name: "Electric",
    slug: "electric",
    description: "Silent, clean, and quick for urban exploration.",
    icon: BatteryCharging,
  },
  {
    name: "Luxury",
    slug: "luxury",
    description: "Flagship machines for premium arrivals.",
    icon: Sparkles,
  },
];

export const bikes: BikeModel[] = [
  {
    id: 1,
    slug: "velora-apex-650",
    name: "Velora Apex 650",
    category: "Sports",
    engine: "649cc parallel twin",
    mileage: "22 km/l",
    transmission: "6-speed manual",
    fuelType: "Petrol",
    dailyPrice: 94,
    weeklyPrice: 579,
    monthlyPrice: 1890,
    rating: 4.9,
    reviews: 184,
    image:
      "https://images.pexels.com/photos/30445392/pexels-photo-30445392.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    alt: "Red premium sports motorcycle in a showroom",
    description:
      "A precision-balanced sports rental for confident riders who want sharp acceleration, premium braking, and a commanding road presence.",
    highlights: ["Dual-channel ABS", "Phone mount", "Riding jacket add-on", "Priority pickup"],
    specs: [
      { label: "Seat height", value: "810 mm" },
      { label: "Tank capacity", value: "15 L" },
      { label: "Range", value: "330 km" },
      { label: "Deposit", value: "$400" },
    ],
    gallery: sharedGallery.slice(1, 5),
  },
  {
    id: 2,
    slug: "royal-classic-350",
    name: "Royal Classic 350",
    category: "Royal Enfield",
    engine: "349cc single",
    mileage: "36 km/l",
    transmission: "5-speed manual",
    fuelType: "Petrol",
    dailyPrice: 72,
    weeklyPrice: 430,
    monthlyPrice: 1390,
    rating: 4.8,
    reviews: 231,
    image:
      "https://images.pexels.com/photos/18744423/pexels-photo-18744423.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    alt: "Classic motorcycle fuel tank detail at sunset",
    description:
      "A timeless ride with relaxed torque, comfortable ergonomics, and the unmistakable feel of a modern classic cruiser.",
    highlights: ["Touring seat", "USB charging", "Helmet included", "City and highway ready"],
    specs: [
      { label: "Seat height", value: "805 mm" },
      { label: "Tank capacity", value: "13 L" },
      { label: "Range", value: "450 km" },
      { label: "Deposit", value: "$250" },
    ],
    gallery: [sharedGallery[7], sharedGallery[6], sharedGallery[4], sharedGallery[1]],
  },
  {
    id: 3,
    slug: "urban-glide-e1",
    name: "Urban Glide E1",
    category: "Electric",
    engine: "4.2 kW motor",
    mileage: "115 km range",
    transmission: "Automatic",
    fuelType: "Electric",
    dailyPrice: 48,
    weeklyPrice: 289,
    monthlyPrice: 990,
    rating: 4.7,
    reviews: 143,
    image:
      "https://images.pexels.com/photos/35748860/pexels-photo-35748860.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    alt: "Electric scooters lined up on an autumn street",
    description:
      "A silent electric city partner with instant torque, predictable range, and app-ready controls for modern urban mobility.",
    highlights: ["Zero emissions", "Fast charger", "Digital lock", "No fuel stops"],
    specs: [
      { label: "Top speed", value: "65 km/h" },
      { label: "Charge time", value: "3.5 hrs" },
      { label: "Range", value: "115 km" },
      { label: "Deposit", value: "$150" },
    ],
    gallery: [sharedGallery[2], sharedGallery[3], sharedGallery[5], sharedGallery[0]],
  },
  {
    id: 4,
    slug: "horizon-adv-500",
    name: "Horizon ADV 500",
    category: "Adventure",
    engine: "471cc twin",
    mileage: "28 km/l",
    transmission: "6-speed manual",
    fuelType: "Petrol",
    dailyPrice: 88,
    weeklyPrice: 540,
    monthlyPrice: 1760,
    rating: 4.9,
    reviews: 198,
    image:
      "https://images.pexels.com/photos/5015285/pexels-photo-5015285.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    alt: "Adventure motorcycle parked on a cliff",
    description:
      "Built for touring days, mountain passes, and mixed terrain routes with ergonomic comfort and stable loaded handling.",
    highlights: ["GPS tracker", "Top box option", "Crash guards", "Roadside support"],
    specs: [
      { label: "Seat height", value: "830 mm" },
      { label: "Tank capacity", value: "17 L" },
      { label: "Range", value: "475 km" },
      { label: "Deposit", value: "$350" },
    ],
    gallery: [sharedGallery[0], sharedGallery[4], sharedGallery[5], sharedGallery[1]],
  },
  {
    id: 5,
    slug: "metro-swift-125",
    name: "Metro Swift 125",
    category: "Scooters",
    engine: "124cc single",
    mileage: "52 km/l",
    transmission: "CVT automatic",
    fuelType: "Petrol",
    dailyPrice: 36,
    weeklyPrice: 210,
    monthlyPrice: 720,
    rating: 4.6,
    reviews: 126,
    image:
      "https://images.pexels.com/photos/12007943/pexels-photo-12007943.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    alt: "A row of compact scooters on a city sidewalk",
    description:
      "Compact, efficient, and simple to operate for everyday city commutes, errands, and short sightseeing plans.",
    highlights: ["Under-seat storage", "Automatic ride", "Low deposit", "Excellent mileage"],
    specs: [
      { label: "Seat height", value: "765 mm" },
      { label: "Tank capacity", value: "5.5 L" },
      { label: "Range", value: "285 km" },
      { label: "Deposit", value: "$100" },
    ],
    gallery: [sharedGallery[2], sharedGallery[1], sharedGallery[3], sharedGallery[6]],
  },
  {
    id: 6,
    slug: "nightfall-cruiser-900",
    name: "Nightfall Cruiser 900",
    category: "Cruisers",
    engine: "900cc V-twin",
    mileage: "18 km/l",
    transmission: "6-speed manual",
    fuelType: "Petrol",
    dailyPrice: 118,
    weeklyPrice: 729,
    monthlyPrice: 2390,
    rating: 4.9,
    reviews: 92,
    image:
      "https://images.pexels.com/photos/26655306/pexels-photo-26655306.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    alt: "Chrome cruiser motorcycle engine close-up",
    description:
      "A deep-torque cruiser for riders who want relaxed luxury, statement styling, and all-day highway comfort.",
    highlights: ["Comfort saddle", "Premium exhaust note", "Touring windscreen", "Insurance support"],
    specs: [
      { label: "Seat height", value: "690 mm" },
      { label: "Tank capacity", value: "16 L" },
      { label: "Range", value: "290 km" },
      { label: "Deposit", value: "$500" },
    ],
    gallery: [sharedGallery[6], sharedGallery[1], sharedGallery[4], sharedGallery[0]],
  },
  {
    id: 7,
    slug: "sovereign-gt-1200",
    name: "Sovereign GT 1200",
    category: "Luxury",
    engine: "1200cc boxer",
    mileage: "17 km/l",
    transmission: "6-speed manual",
    fuelType: "Petrol",
    dailyPrice: 148,
    weeklyPrice: 920,
    monthlyPrice: 2990,
    rating: 5,
    reviews: 61,
    image:
      "https://images.pexels.com/photos/30387182/pexels-photo-30387182.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    alt: "Premium touring motorcycle front view in a showroom",
    description:
      "A flagship touring machine with refined road manners, premium electronics, and first-class comfort for high-end itineraries.",
    highlights: ["Heated grips", "Adaptive lighting", "Concierge pickup", "Premium panniers"],
    specs: [
      { label: "Seat height", value: "820 mm" },
      { label: "Tank capacity", value: "20 L" },
      { label: "Range", value: "340 km" },
      { label: "Deposit", value: "$800" },
    ],
    gallery: [sharedGallery[3], sharedGallery[0], sharedGallery[6], sharedGallery[5]],
  },
  {
    id: 8,
    slug: "aero-strada-s",
    name: "Aero Strada S",
    category: "Sports",
    engine: "937cc L-twin",
    mileage: "19 km/l",
    transmission: "6-speed quickshift",
    fuelType: "Petrol",
    dailyPrice: 136,
    weeklyPrice: 850,
    monthlyPrice: 2780,
    rating: 4.9,
    reviews: 77,
    image:
      "https://images.pexels.com/photos/3621667/pexels-photo-3621667.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    alt: "Premium motorcycle tank close up with metallic finish",
    description:
      "A premium sport-touring rental with confident power delivery, quick-shift precision, and a luxury cockpit feel.",
    highlights: ["Quickshifter", "Sport ABS", "Performance tires", "GoPro mount add-on"],
    specs: [
      { label: "Seat height", value: "825 mm" },
      { label: "Tank capacity", value: "16 L" },
      { label: "Range", value: "305 km" },
      { label: "Deposit", value: "$650" },
    ],
    gallery: [sharedGallery[6], sharedGallery[3], sharedGallery[1], sharedGallery[5]],
  },
];

export const carCategories: CategoryItem[] = [
  {
    name: "SUVs",
    slug: "suvs",
    description: "Commanding space and all-road confidence.",
    icon: Route,
  },
  {
    name: "Sedans",
    slug: "sedans",
    description: "Refined comfort for business and city drives.",
    icon: Car,
  },
  {
    name: "Hatchbacks",
    slug: "hatchbacks",
    description: "Agile city cars with effortless parking.",
    icon: CarFront,
  },
  {
    name: "Luxury",
    slug: "luxury",
    description: "Flagship chauffeur-grade experiences.",
    icon: Sparkles,
  },
  {
    name: "Electric",
    slug: "electric",
    description: "Silent, clean, and app-connected mobility.",
    icon: BatteryCharging,
  },
  {
    name: "Sports",
    slug: "sports",
    description: "Performance machines for thrill seekers.",
    icon: Gauge,
  },
  {
    name: "MUV/MPV",
    slug: "muv",
    description: "Seven-seat comfort for groups and families.",
    icon: Users,
  },
];

const carGallery: GalleryImage[] = [
  {
    id: "gt-detail",
    src: "https://images.pexels.com/photos/7707032/pexels-photo-7707032.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Blue sports car wheel and design detail",
    caption: "Performance-grade detailing before every handover",
  },
  {
    id: "showroom-luxury",
    src: "https://images.pexels.com/photos/36499059/pexels-photo-36499059.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Luxury car front view at an indoor show",
    caption: "Showroom checks across the premium car fleet",
  },
  {
    id: "ev-fleet",
    src: "https://images.pexels.com/photos/28851165/pexels-photo-28851165.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Electric cars charging in an underground garage",
    caption: "Charging-ready electric options for city plans",
  },
  {
    id: "tail-light",
    src: "https://images.pexels.com/photos/38827377/pexels-photo-38827377.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Modern car tail light design detail",
    caption: "Design details kept immaculate between rentals",
  },
  {
    id: "alpine-drive",
    src: "https://images.pexels.com/photos/1132358/pexels-photo-1132358.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Cars on a scenic road with snowy mountains",
    caption: "Highway routes mapped with support access",
  },
  {
    id: "open-road",
    src: "https://images.pexels.com/photos/18059861/pexels-photo-18059861.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Silver convertible car driving fast on a highway",
    caption: "Convertible freedom on scenic coastal roads",
  },
  {
    id: "track-sports",
    src: "https://images.pexels.com/photos/27505234/pexels-photo-27505234.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "Blue sports car speeding on a race track",
    caption: "Track-tuned sports models for weekend drives",
  },
  {
    id: "city-sedan",
    src: "https://images.pexels.com/photos/33375071/pexels-photo-33375071.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
    alt: "White sedan parked in an urban setting",
    caption: "Refined sedans for business and city drives",
  },
];

export const carGalleryImages = carGallery;

const carModels: CarModel[] = [
  {
    id: 9,
    slug: "atlas-ridge-xuv",
    name: "Atlas Ridge XUV",
    category: "SUVs",
    engine: "2.0L turbo petrol",
    mileage: "15 km/l",
    transmission: "8-speed automatic",
    fuelType: "Petrol",
    seats: 5,
    dailyPrice: 105,
    weeklyPrice: 640,
    monthlyPrice: 2100,
    rating: 4.8,
    reviews: 156,
    image:
      "https://images.pexels.com/photos/33532868/pexels-photo-33532868.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    alt: "Modern black SUV parked on a sunny city street",
    description:
      "A commanding premium SUV for road trips, airport transfers, and family days with generous space and all-road confidence.",
    highlights: ["Panoramic sunroof", "Adaptive cruise control", "Child seat add-on", "GPS tracking"],
    specs: [
      { label: "Seating", value: "5 seats" },
      { label: "Boot space", value: "540 L" },
      { label: "Drivetrain", value: "AWD" },
      { label: "Deposit", value: "$450" },
    ],
    gallery: [carGallery[4], carGallery[1], carGallery[0], carGallery[5]],
  },
  {
    id: 10,
    slug: "meridian-s90",
    name: "Meridian S90",
    category: "Sedans",
    engine: "1.5L turbo",
    mileage: "19 km/l",
    transmission: "7-speed automatic",
    fuelType: "Petrol",
    seats: 5,
    dailyPrice: 78,
    weeklyPrice: 470,
    monthlyPrice: 1540,
    rating: 4.7,
    reviews: 132,
    image:
      "https://images.pexels.com/photos/17601809/pexels-photo-17601809.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    alt: "Premium sedan navigating city streets at twilight",
    description:
      "A refined executive sedan with a quiet cabin, smooth automatic drive, and polished city manners for business travel.",
    highlights: ["Leather interior", "Wireless charging", "360 camera", "Concierge pickup"],
    specs: [
      { label: "Seating", value: "5 seats" },
      { label: "Boot space", value: "480 L" },
      { label: "Drivetrain", value: "FWD" },
      { label: "Deposit", value: "$300" },
    ],
    gallery: [carGallery[7], carGallery[2], carGallery[4], carGallery[1]],
  },
  {
    id: 11,
    slug: "urban-hatch-z",
    name: "Urban Hatch Z",
    category: "Hatchbacks",
    engine: "1.2L petrol",
    mileage: "21 km/l",
    transmission: "5-speed manual",
    fuelType: "Petrol",
    seats: 5,
    dailyPrice: 45,
    weeklyPrice: 265,
    monthlyPrice: 880,
    rating: 4.5,
    reviews: 98,
    image:
      "https://images.pexels.com/photos/17209676/pexels-photo-17209676.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    alt: "White compact car parked near an urban building at sunset",
    description:
      "A light, efficient city car with easy parking, great mileage, and a low deposit for everyday urban plans.",
    highlights: ["Easy parking", "Great mileage", "Rear camera", "Low deposit"],
    specs: [
      { label: "Seating", value: "5 seats" },
      { label: "Boot space", value: "310 L" },
      { label: "Drivetrain", value: "FWD" },
      { label: "Deposit", value: "$150" },
    ],
    gallery: [carGallery[3], carGallery[7], carGallery[5], carGallery[4]],
  },
  {
    id: 12,
    slug: "sovereign-grand",
    name: "Sovereign Grand",
    category: "Luxury",
    engine: "3.0L V6",
    mileage: "12 km/l",
    transmission: "9-speed automatic",
    fuelType: "Petrol",
    seats: 5,
    dailyPrice: 190,
    weeklyPrice: 1150,
    monthlyPrice: 3750,
    rating: 4.9,
    reviews: 64,
    image:
      "https://images.pexels.com/photos/34562593/pexels-photo-34562593.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    alt: "Luxury white car parked at twilight near a shopping center",
    description:
      "A flagship luxury rental with ventilated seats, adaptive suspension, and chauffeur add-ons for premium arrivals.",
    highlights: ["Chauffeur add-on", "Ventilated seats", "Adaptive suspension", "Premium sound"],
    specs: [
      { label: "Seating", value: "5 seats" },
      { label: "Boot space", value: "520 L" },
      { label: "Drivetrain", value: "AWD" },
      { label: "Deposit", value: "$900" },
    ],
    gallery: [carGallery[1], carGallery[4], carGallery[3], carGallery[5]],
  },
  {
    id: 13,
    slug: "volt-ev",
    name: "Volt EV",
    category: "Electric",
    engine: "150 kW motor",
    mileage: "460 km range",
    transmission: "Single-speed automatic",
    fuelType: "Electric",
    seats: 5,
    dailyPrice: 85,
    weeklyPrice: 510,
    monthlyPrice: 1680,
    rating: 4.8,
    reviews: 110,
    image:
      "https://images.pexels.com/photos/35736779/pexels-photo-35736779.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    alt: "Electric car charging at an urban station",
    description:
      "A silent electric sedan with long range, fast charging, and app-ready controls for clean urban mobility.",
    highlights: ["Zero emissions", "Fast charging", "Autopilot-ready", "Phone key"],
    specs: [
      { label: "Seating", value: "5 seats" },
      { label: "Boot space", value: "420 L" },
      { label: "Drivetrain", value: "RWD" },
      { label: "Deposit", value: "$400" },
    ],
    gallery: [carGallery[2], carGallery[3], carGallery[7], carGallery[4]],
  },
  {
    id: 14,
    slug: "apex-gt",
    name: "Apex GT",
    category: "Sports",
    engine: "2.5L turbo",
    mileage: "11 km/l",
    transmission: "8-speed automatic",
    fuelType: "Petrol",
    seats: 4,
    dailyPrice: 160,
    weeklyPrice: 980,
    monthlyPrice: 3200,
    rating: 4.9,
    reviews: 74,
    image:
      "https://images.pexels.com/photos/15713937/pexels-photo-15713937.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    alt: "Orange sports car driving on a road",
    description:
      "A track-inspired sports coupe with launch control, sport exhaust, and performance tires for weekend drives.",
    highlights: ["Launch control", "Sport exhaust", "Track mode", "Performance tires"],
    specs: [
      { label: "Seating", value: "4 seats" },
      { label: "Boot space", value: "280 L" },
      { label: "Drivetrain", value: "RWD" },
      { label: "Deposit", value: "$800" },
    ],
    gallery: [carGallery[0], carGallery[6], carGallery[5], carGallery[1]],
  },
  {
    id: 15,
    slug: "horizon-mpv-8",
    name: "Horizon MPV 8",
    category: "MUV/MPV",
    engine: "2.0L diesel",
    mileage: "16 km/l",
    transmission: "8-speed automatic",
    fuelType: "Diesel",
    seats: 7,
    dailyPrice: 95,
    weeklyPrice: 575,
    monthlyPrice: 1880,
    rating: 4.6,
    reviews: 87,
    image:
      "https://images.pexels.com/photos/16789398/pexels-photo-16789398.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    alt: "Black family van driving through a neon city street",
    description:
      "A seven-seat people carrier with sliding doors, generous luggage space, and group-friendly comfort for crews and families.",
    highlights: ["Seven seats", "Sliding doors", "Roof luggage", "Group friendly"],
    specs: [
      { label: "Seating", value: "7 seats" },
      { label: "Boot space", value: "580 L" },
      { label: "Drivetrain", value: "FWD" },
      { label: "Deposit", value: "$350" },
    ],
    gallery: [carGallery[5], carGallery[4], carGallery[1], carGallery[3]],
  },
  {
    id: 16,
    slug: "summit-hybrid",
    name: "Summit Hybrid",
    category: "SUVs",
    engine: "2.5L hybrid",
    mileage: "22 km/l",
    transmission: "e-CVT automatic",
    fuelType: "Hybrid",
    seats: 5,
    dailyPrice: 120,
    weeklyPrice: 720,
    monthlyPrice: 2350,
    rating: 4.8,
    reviews: 143,
    image:
      "https://images.pexels.com/photos/16646416/pexels-photo-16646416.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
    alt: "White hybrid SUV parked outdoors on a paved lot",
    description:
      "A hybrid SUV balancing city efficiency with touring range, heads-up display, and towing-ready capability.",
    highlights: ["Hybrid economy", "Heads-up display", "Hill descent", "Towing ready"],
    specs: [
      { label: "Seating", value: "5 seats" },
      { label: "Boot space", value: "500 L" },
      { label: "Drivetrain", value: "AWD" },
      { label: "Deposit", value: "$500" },
    ],
    gallery: [carGallery[7], carGallery[2], carGallery[0], carGallery[4]],
  },
];

export const cars: VehicleModel[] = carModels;

export const heroStats = [
  { label: "Happy Riders", value: 1000, suffix: "+" },
  { label: "Premium Bikes", value: 300, suffix: "+" },
  { label: "Roadside Support", value: 24, suffix: "x7" },
];

export const fleetStats = [
  { label: "Happy Riders", value: 1000, suffix: "+" },
  { label: "Premium Bikes", value: 300, suffix: "+" },
  { label: "Premium Cars", value: 200, suffix: "+" },
  { label: "Average Rating", value: 49, suffix: "/50" },
];

export const trustedBrands = ["AstraBank", "Northline", "Summit Hotels", "UrbanArc", "Peak Studio"];

export const whyFeatures: FeatureItem[] = [
  {
    title: "Verified Fleet",
    description: "Every bike and car passes a 42-point safety and documentation inspection.",
    icon: BadgeCheck,
  },
  {
    title: "Daily Sanitization",
    description: "Helmets, seats, cabins, and storage areas are reset before every rental.",
    icon: Sparkles,
  },
  {
    title: "Affordable Pricing",
    description: "Transparent daily, weekly, monthly, and corporate pricing without hidden fees.",
    icon: WalletCards,
  },
  {
    title: "Roadside Assistance",
    description: "Live support and recovery coordination across every approved route.",
    icon: Wrench,
  },
  {
    title: "GPS Tracking",
    description: "Connected fleet visibility keeps bookings secure and operations reliable.",
    icon: Navigation,
  },
  {
    title: "Helmet Included",
    description: "DOT-certified helmets are included with every premium rental plan.",
    icon: ShieldCheck,
  },
  {
    title: "Insurance Support",
    description: "Optional coverage upgrades help protect riders and fleet partners.",
    icon: ShieldCheck,
  },
  {
    title: "24/7 Customer Care",
    description: "A trained ride desk is available before pickup, during rides, and after return.",
    icon: Headphones,
  },
];

export const processSteps = [
  { title: "Choose Vehicle", description: "Select a premium bike or car for your route and riding style.", icon: BikeIcon },
  { title: "Select Dates", description: "Reserve daily, weekly, monthly, or custom corporate windows.", icon: CalendarCheck },
  { title: "Upload License", description: "Share license details now or attach documents later via EmailJS.", icon: UploadCloud },
  { title: "Confirm Booking", description: "Our ride desk verifies availability and sends pickup instructions.", icon: BadgeCheck },
  { title: "Pickup", description: "Collect your sanitized vehicle, helmet, and route checklist.", icon: MapPinned },
  { title: "Enjoy Ride", description: "Drive with GPS visibility and support-ready assistance.", icon: Zap },
  { title: "Return", description: "Drop the vehicle back after inspection and receive final confirmation.", icon: HeartHandshake },
];

export const packages: PackageItem[] = [
  {
    name: "Daily",
    price: "$79",
    frequency: "per day",
    description: "Designed for city plans, date rides, and spontaneous day trips.",
    features: ["Helmet included", "100 km allowance", "Same-day pickup", "Basic support"],
    accent: "blue",
  },
  {
    name: "Weekly",
    price: "$449",
    frequency: "per week",
    description: "Best value for touring, vacation weeks, and extended test rides.",
    features: ["850 km allowance", "Priority bike swap", "Route planning", "Roadside support"],
    accent: "amber",
  },
  {
    name: "Monthly",
    price: "$1490",
    frequency: "per month",
    description: "Flexible mobility for relocations, long projects, and seasonal riders.",
    features: ["Unlimited city use", "Maintenance included", "Insurance support", "Concierge check-ins"],
    accent: "green",
  },
  {
    name: "Corporate",
    price: "Custom",
    frequency: "fleet terms",
    description: "Managed rentals for brands, crews, hotels, and executive programs.",
    features: ["Dedicated manager", "Fleet dashboards", "Bulk billing", "Branded handover"],
    accent: "dark",
  },
];

export const destinations = [
  {
    title: "Coastal Highway",
    description: "Smooth curves, ocean air, and premium cruiser-friendly cafe stops.",
    image:
      "https://images.pexels.com/photos/4594010/pexels-photo-4594010.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1000",
  },
  {
    title: "Mountain Pass",
    description: "Adventure bikes, colder air, and support-ready elevation routes.",
    image:
      "https://images.pexels.com/photos/35424328/pexels-photo-35424328.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1000",
  },
  {
    title: "City Lights Loop",
    description: "Electric and scooter routes through food districts and skyline views.",
    image:
      "https://images.pexels.com/photos/9607344/pexels-photo-9607344.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1000",
  },
];

export const testimonials = [
  {
    name: "Maya Kapoor",
    role: "Product Lead",
    rating: 5,
    quote:
      "Velora felt more like a concierge mobility brand than a rental counter. The bike was flawless and the pickup was calm, fast, and premium.",
    photo:
      "https://images.pexels.com/photos/9607206/pexels-photo-9607206.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=220&w=220",
  },
  {
    name: "Arjun Mehta",
    role: "Weekend Tourer",
    rating: 5,
    quote:
      "The ADV 500 made our mountain route effortless. GPS tracking, support calls, and the helmet quality were all better than expected.",
    photo:
      "https://images.pexels.com/photos/2382165/pexels-photo-2382165.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=220&w=220",
  },
  {
    name: "Nora Shah",
    role: "Creative Director",
    rating: 5,
    quote:
      "I booked a luxury bike for a brand shoot and the entire experience felt agency-grade. Clean design, clear pricing, and reliable coordination.",
    photo:
      "https://images.pexels.com/photos/18034227/pexels-photo-18034227.png?auto=compress&cs=tinysrgb&fit=crop&h=220&w=220",
  },
];

export const faqItems: FAQItem[] = [
  {
    question: "What documents are required to rent a vehicle?",
    answer:
      "You need a valid driving license for the selected vehicle category, a government ID, and a refundable security deposit. International riders can use an eligible international driving permit.",
  },
  {
    question: "Can I extend my booking after pickup?",
    answer:
      "Yes. Contact the ride desk before your return time. Extensions depend on vehicle availability and are billed at the matching plan rate.",
  },
  {
    question: "Is fuel included in the rental price?",
    answer:
      "Fuel is not included for petrol and diesel vehicles. Electric bikes and cars are handed over with a ready charge, and charging guidance is shared during pickup.",
  },
  {
    question: "Do you provide helmets and safety gear?",
    answer:
      "A certified helmet is included with every bike booking, and child seats are available for car rentals on request. Jackets, gloves, luggage, and camera mounts can be added based on availability.",
  },
  {
    question: "What happens if the vehicle breaks down?",
    answer:
      "Our 24x7 support team coordinates troubleshooting, roadside assistance, replacement options, or recovery depending on your location and plan.",
  },
  {
    question: "Can companies book multiple vehicles?",
    answer:
      "Yes. Corporate plans include bulk scheduling, route coordination, documentation support, and dedicated billing for teams or hospitality partners.",
  },
];

export const achievements = [
  { label: "Cities served", value: "12" },
  { label: "Fleet uptime", value: "98%" },
  { label: "Average rating", value: "4.9/5" },
  { label: "Support SLA", value: "15 min" },
];

export const timeline = [
  { year: "2019", title: "Founded with 18 verified bikes and a premium handover model." },
  { year: "2021", title: "Launched touring packages with GPS support and route planning." },
  { year: "2024", title: "Expanded into electric mobility and corporate fleet programs." },
  { year: "2026", title: "Building connected rentals for hotels, creators, and enterprise teams." },
];

export const teamMembers = [
  { name: "Rhea Anand", role: "Founder and Fleet Strategy" },
  { name: "Kabir Rao", role: "Head of Ride Operations" },
  { name: "Ishan Paul", role: "Lead Service Engineer" },
];

export const contactCards = [
  { label: "Phone", value: "9644550437", icon: Headphones },
  { label: "Email", value: "rentalpoint37@gmail.com", icon: Sparkles },
  { label: "Address", value: "G-59, Yaswant Plaza, opposite Railway Station Road, Flim Colony, Chhoti Gwaltoli, Indore, Madhya Pradesh 452001", icon: MapPinned },
  { label: "Working Hours", value: "Mon-Sat, 7:00 AM - 11:00 PM", icon: Clock3 },
];

export const footerLinks = {
  company: ["About", "Gallery", "Contact", "Book Bike"],
  quickLinks: ["Home", "Bikes", "Cars", "Pricing", "FAQs"],
  policies: ["Rental Agreement", "Damage Policy", "Privacy Policy", "Refund Policy"],
};

export const supportHighlights = [
  { title: "Fleet", icon: CarFront },
  { title: "Corporate", icon: BriefcaseBusiness },
  { title: "Verified", icon: ShieldCheck },
];