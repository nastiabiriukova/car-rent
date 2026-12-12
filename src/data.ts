import fiat500 from "./assets/cars/fiat500.jpg";
import polo from "./assets/cars/polo.jpg";
import clio from "./assets/cars/clio.jpg";
import golf from "./assets/cars/golf.jpg";
import jogger from "./assets/cars/jogger.jpg";
import xc40 from "./assets/cars/xc40.jpg";
// SAMPLE DATA for the prototype. In production this comes from the API, keyed by
// the widget's client-id. Extras and fees mirror what Wiber charges at Alicante
// Airport (Dec 2026) so the numbers feel real; each shop sets its own.

export type PaymentMode = "prepay" | "deposit" | "request";
export type CarCategory = "small" | "compact" | "suv" | "family";
export type ExtraId = "babySeat" | "childSeat" | "booster" | "driver";
export type Cover = "basic" | "full";

export interface Location {
  id: string;
  name: string;
  detail: string;
  airport: boolean;
}

export type CarShape = "city" | "hatch" | "suv" | "mpv";

export interface Car {
  id: string;
  /** Body shape, for the drawn fallback when a photo is missing or fails. */
  shape: CarShape;
  name: string;
  category: CarCategory;
  seats: number;
  bags: number;
  doors: number;
  automatic: boolean;
  /** km included; null = unlimited. */
  km: number | null;
  /** Euros per day in low season. */
  daily: number;
  /** Cars free for the searched dates. 0 = sold out. */
  available: number;
  /** Photo, 3:2. Prototype uses stock photos ("or similar"); shops replace them with their own. */
  image?: string;
  /** CSS object-position, to keep the car in frame when the photo is cropped. */
  focus?: string;
}

export interface Extra {
  id: ExtraId;
  group: "seats" | "driver";
  /** Euros per day. */
  price: number;
  /** Most charged per unit per rental. */
  cap: number;
  /** Units free for the dates; undefined = unlimited. */
  stock?: number;
  /** Most one renter can add. */
  max: number;
}

export interface Shop {
  id: string;
  name: string;
  phone: string;
  whatsapp: string;
  paymentMode: PaymentMode;
  depositShare: number;
  minAge: number;
  youngUntil: number;
  youngFee: number;
  youngCap: number;
  opens: string;
  closes: string;
  afterHoursFee: number;
  oneWayFee: number;
  excess: number;
  fullCoverPerDay: number;
  weeklyDiscount: number;
  highSeasonMonths: number[];
  highSeasonFactor: number;
  freeCancelHours: number;
  promoCodes: Record<string, number>;
  locations: Location[];
  cars: Car[];
  extras: Extra[];
}

export const shop: Shop = {
  id: "sol-rent-a-car",
  name: "Sol Rent a Car",
  phone: "+34 600 000 000",
  whatsapp: "34600000000",
  paymentMode: "deposit",
  depositShare: 0.2,
  minAge: 21,
  youngUntil: 24,
  youngFee: 9,
  youngCap: 90,
  opens: "08:00",
  closes: "21:00",
  afterHoursFee: 25,
  oneWayFee: 40,
  excess: 1000,
  fullCoverPerDay: 14,
  weeklyDiscount: 0.1,
  highSeasonMonths: [5, 6, 7, 8],
  highSeasonFactor: 1.3,
  freeCancelHours: 48,
  promoCodes: { WELCOME10: 0.1 },
  locations: [
    { id: "alc", name: "Alicante Airport (ALC)", detail: "Meet & greet in the arrivals hall", airport: true },
    { id: "alc-city", name: "Alicante city centre", detail: "Calle San Fernando 12", airport: false },
    { id: "benidorm", name: "Benidorm", detail: "Av. del Mediterráneo 45", airport: false },
    { id: "rmu", name: "Murcia Airport (RMU)", detail: "Car park P1, row C", airport: true },
  ],
  cars: [
    { id: "fiat500", shape: "city", image: fiat500, focus: "45% 60%", name: "Fiat 500", category: "small", seats: 4, bags: 1, doors: 3, automatic: false, km: null, daily: 29, available: 2 },
    {
      id: "polo", shape: "hatch", image: polo, focus: "50% 55%", name: "Volkswagen Polo", category: "small", seats: 5, bags: 2, doors: 5, automatic: false, km: null, daily: 34, available: 6,
    },
    { id: "clio", shape: "hatch", image: clio, focus: "50% 55%", name: "Renault Clio", category: "compact", seats: 5, bags: 2, doors: 5, automatic: true, km: null, daily: 41, available: 4 },
    {
      id: "golf", shape: "hatch", image: golf, focus: "55% 60%", name: "Volkswagen Golf", category: "compact", seats: 5, bags: 3, doors: 5, automatic: true, km: null, daily: 46, available: 3,
    },
    { id: "jogger", shape: "mpv", image: jogger, focus: "50% 62%", name: "Dacia Jogger", category: "family", seats: 7, bags: 3, doors: 5, automatic: false, km: 800, daily: 59, available: 1 },
    {
      id: "xc40", shape: "suv", image: xc40, focus: "40% 50%", name: "Volvo XC40", category: "suv", seats: 5, bags: 4, doors: 5, automatic: true, km: null, daily: 74, available: 0,
    },
  ],
  extras: [
    { id: "babySeat", group: "seats", price: 11.8, cap: 95, stock: 2, max: 2 },
    { id: "childSeat", group: "seats", price: 11.8, cap: 95, stock: 4, max: 2 },
    { id: "booster", group: "seats", price: 11.8, cap: 95, stock: 0, max: 2 },
    { id: "driver", group: "driver", price: 9, cap: 90, max: 3 },
  ],
};
