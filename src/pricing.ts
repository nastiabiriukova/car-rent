import type { Car, Cover, ExtraId, PaymentMode, Shop } from "./data";

export type AgeBand = "young" | "standard" | "senior";

export interface Trip {
  pickupId: string;
  returnId: string;
  oneWay: boolean;
  start: string; // YYYY-MM-DD
  end: string; // "" while the renter is still choosing
  pickupTime: string; // HH:MM
  returnTime: string;
  age: AgeBand;
}

export interface Selection {
  carId: string | null;
  cover: Cover;
  extras: Partial<Record<ExtraId, number>>;
  promo: string | null;
}

export interface Line {
  key: string;
  amount: number;
}

export interface Quote {
  days: number;
  car: Car | null;
  carGross: number;
  carDaily: number;
  weekly: number;
  cover: number;
  extras: { id: ExtraId; qty: number; amount: number; capped: boolean }[];
  oneWay: number;
  afterHours: number;
  young: number;
  promo: number;
  total: number;
  dueNow: number;
  dueLater: number;
}

export const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const fromISO = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y!, m! - 1, d!);
};

export const addDays = (s: string, n: number) => {
  const d = fromISO(s);
  d.setDate(d.getDate() + n);
  return toISO(d);
};

const minutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h! * 60 + m!;
};

/** 24-hour periods, with a 59-minute grace on return. */
export function rentalDays(trip: Pick<Trip, "start" | "end" | "pickupTime" | "returnTime">) {
  if (!trip.end) return 0;
  const dayDiff = Math.round((fromISO(trip.end).getTime() - fromISO(trip.start).getTime()) / 86_400_000);
  const extra = minutes(trip.returnTime) - minutes(trip.pickupTime) > 59 ? 1 : 0;
  return Math.max(1, dayDiff + extra);
}

export const isAfterHours = (shop: Shop, time: string) =>
  minutes(time) < minutes(shop.opens) || minutes(time) > minutes(shop.closes);

const round2 = (n: number) => Math.round(n * 100) / 100;

export function carPrice(shop: Shop, car: Car, trip: Trip) {
  const days = Math.max(1, rentalDays(trip));
  let sum = 0;
  for (let i = 0; i < days; i++) {
    const month = fromISO(addDays(trip.start, i)).getMonth();
    sum += car.daily * (shop.highSeasonMonths.includes(month) ? shop.highSeasonFactor : 1);
  }
  const gross = Math.round(sum);
  const weekly = days >= 7 ? Math.round(gross * shop.weeklyDiscount) : 0;
  return { days, gross, weekly, net: gross - weekly, perDay: Math.round((gross - weekly) / days) };
}

export function quote(shop: Shop, trip: Trip, sel: Selection, mode: PaymentMode): Quote {
  const days = Math.max(1, rentalDays(trip));
  const car = shop.cars.find((c) => c.id === sel.carId) ?? null;
  const price = car ? carPrice(shop, car, trip) : { gross: 0, weekly: 0, net: 0 };
  const cover = car && sel.cover === "full" ? shop.fullCoverPerDay * days : 0;
  const extras = shop.extras
    .map((e) => {
      const qty = sel.extras[e.id] ?? 0;
      const perUnit = Math.min(e.price * days, e.cap);
      return { id: e.id, qty, amount: round2(qty * perUnit), capped: e.price * days > e.cap };
    })
    .filter((e) => e.qty > 0);
  const oneWay = trip.oneWay && trip.returnId !== trip.pickupId ? shop.oneWayFee : 0;
  const afterHours =
    (isAfterHours(shop, trip.pickupTime) ? shop.afterHoursFee : 0) +
    (isAfterHours(shop, trip.returnTime) ? shop.afterHoursFee : 0);
  const young = trip.age === "young" ? Math.min(shop.youngFee * days, shop.youngCap) : 0;
  const rate = sel.promo ? (shop.promoCodes[sel.promo] ?? 0) : 0;
  const promo = Math.round(price.net * rate);
  const total = car
    ? round2(price.net + cover + extras.reduce((s, e) => s + e.amount, 0) + oneWay + afterHours + young - promo)
    : 0;
  const dueNow = mode === "prepay" ? total : mode === "deposit" ? Math.round(total * shop.depositShare) : 0;
  return {
    days,
    car,
    carGross: price.gross,
    carDaily: Math.round(price.gross / days),
    weekly: price.weekly,
    cover,
    extras,
    oneWay,
    afterHours,
    young,
    promo,
    total,
    dueNow,
    dueLater: round2(total - dueNow),
  };
}
