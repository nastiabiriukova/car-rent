import { useEffect, useMemo, useRef, useState } from "react";

function useClickOutside(active: boolean, onOutside: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!active) return;
    const handle = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onOutside();
    };
    document.addEventListener("pointerdown", handle);
    return () => document.removeEventListener("pointerdown", handle);
  }, [active, onOutside]);
  return ref;
}

type Theme = "default" | "round" | "minimal" | "dark";
type IconName =
  | "pin"
  | "calendar"
  | "clock"
  | "user"
  | "chevron"
  | "check"
  | "arrow"
  | "car"
  | "bag"
  | "gear"
  | "gps"
  | "seat"
  | "driver"
  | "globe"
  | "shield"
  | "card"
  | "wallet"
  | "phone"
  | "info"
  | "close"
  | "plus"
  | "minus"
  | "search"
  | "plane"
  | "tag"
  | "sort"
  | "tagline";

const Icon = ({ name, size = 18 }: { name: IconName; size?: number }) => {
  const paths: Record<IconName, React.ReactNode> = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </>
    ),
    sort: <path d="M7 4v16M3.5 7.5 7 4l3.5 3.5M17 20V4M13.5 16.5 17 20l3.5-3.5" />,
    tagline: (
      <>
        <path d="M3 12.6V4a1 1 0 0 1 1-1h8.6a1 1 0 0 1 .7.3l7.4 7.4a1 1 0 0 1 0 1.4l-8.6 8.6a1 1 0 0 1-1.4 0l-7.4-7.4a1 1 0 0 1-.3-.7z" />
        <circle cx="7.5" cy="7.5" r="1.2" />
      </>
    ),
    tag: (
      <>
        <path d="M3 12.6V4a1 1 0 0 1 1-1h8.6a1 1 0 0 1 .7.3l7.4 7.4a1 1 0 0 1 0 1.4l-8.6 8.6a1 1 0 0 1-1.4 0l-7.4-7.4a1 1 0 0 1-.3-.7z" fill="currentColor" stroke="none" />
        <circle cx="7.5" cy="7.5" r="1.5" fill="var(--badge-bg, #111)" stroke="none" />
      </>
    ),
    plane: <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />,
    pin: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    chevron: <path d="m8 10 4 4 4-4" />,
    check: <path d="m5 12 4 4L19 6" />,
    arrow: <path d="m9 18 6-6-6-6" />,
    car: (
      <>
        <path d="m5 17-2-1v-5l2-2 2-4h10l2 4 2 2v5l-2 1" />
        <path d="M5 9h14M7 17v2M17 17v2M6 14h2M16 14h2" />
      </>
    ),
    bag: (
      <>
        <path d="M5 8h14v12H5z" />
        <path d="M9 8V5h6v3" />
      </>
    ),
    gear: (
      <>
        <circle cx="5" cy="5" r="2" />
        <circle cx="12" cy="5" r="2" />
        <circle cx="19" cy="5" r="2" />
        <circle cx="5" cy="19" r="2" />
        <circle cx="12" cy="19" r="2" />
        <path d="M5 7v10M12 7v10M19 7v5H5" />
      </>
    ),
    gps: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="m14.8 8.5-1.7 4.6-4.6 1.7 1.7-4.6 4.6-1.7Z" />
      </>
    ),
    seat: (
      <>
        <path d="M7 4v8c0 3 2 5 5 5h6" />
        <path d="M5 11h8l2 6M5 20h14" />
      </>
    ),
    driver: (
      <>
        <circle cx="10" cy="7" r="3" />
        <path d="M4 18a6 6 0 0 1 12 0M18 8v6M15 11h6" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-5" />
      </>
    ),
    card: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 10h18M7 15h3" />
      </>
    ),
    wallet: (
      <>
        <path d="M4 6h14v14H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12" />
        <path d="M14 11h7v5h-7z" />
      </>
    ),
    phone: (
      <path d="M7 3H4a2 2 0 0 0-2 2c0 9.4 7.6 17 17 17a2 2 0 0 0 2-2v-3l-5-1-2 3c-4-1.5-7.5-5-9-9l3-2-1-5Z" />
    ),
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v6M12 7h.01" />
      </>
    ),
    close: <path d="m6 6 12 12M18 6 6 18" />,
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
};

const locations = [
  { city: "Lisbon Airport", detail: "Humberto Delgado Airport, LIS" },
  { city: "Lisbon Downtown", detail: "Praça Marquês de Pombal" },
  { city: "Porto Airport", detail: "Francisco Sá Carneiro Airport, OPO" },
  { city: "Porto Downtown", detail: "Rua de Camões, Porto" },
  { city: "Faro Airport", detail: "Faro International Airport, FAO" },
  { city: "Cascais", detail: "Cascais Railway Station" },
];

const vehicles = [
  {
    id: "polo",
    name: "Volkswagen Polo",
    category: "Economy",
    seats: 5,
    bags: 2,
    transmission: "Manual",
    image:
      "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?auto=format&fit=crop&w=900&q=85",
    plans: [
      { id: "basic", name: "Basic", price: 34, features: [] as string[] },
      { id: "flex", name: "Flex", price: 42, features: [] as string[], best: true },
    ],
  },
  {
    id: "golf",
    name: "Volkswagen Golf",
    category: "Compact",
    seats: 5,
    bags: 3,
    transmission: "Automatic",
    image:
      "https://images.unsplash.com/photo-1690278289651-895463644114?auto=format&fit=crop&w=900&q=85",
    plans: [
      { id: "basic", name: "Basic", price: 51, features: [] as string[] },
      { id: "flex", name: "Flex", price: 59, features: [] as string[], best: true, save: 15 },
    ],
  },
  {
    id: "xc40",
    name: "Volvo XC40",
    category: "SUV",
    seats: 5,
    bags: 4,
    transmission: "Automatic",
    image:
      "https://images.unsplash.com/photo-1685855112652-ddc47c27a4fc?auto=format&fit=crop&w=900&q=85",
    plans: [
      { id: "basic", name: "Basic", price: 70, features: [] as string[] },
      { id: "flex", name: "Flex", price: 78, features: [] as string[], best: true },
    ],
  },
  {
    id: "fiat500",
    name: "Fiat 500",
    category: "Economy",
    seats: 4,
    bags: 1,
    transmission: "Manual",
    image: "",
    plans: [
      { id: "basic", name: "Basic", price: 29, features: [] as string[] },
      { id: "flex", name: "Flex", price: 37, features: [] as string[], best: true },
    ],
  },
  {
    id: "clio",
    name: "Renault Clio",
    category: "Economy",
    seats: 5,
    bags: 2,
    transmission: "Manual",
    image: "",
    plans: [
      { id: "basic", name: "Basic", price: 32, features: [] as string[] },
      { id: "flex", name: "Flex", price: 40, features: [] as string[], best: true },
    ],
  },
  {
    id: "yaris",
    name: "Toyota Yaris Hybrid",
    category: "Economy",
    seats: 5,
    bags: 2,
    transmission: "Automatic",
    image: "",
    plans: [
      { id: "basic", name: "Basic", price: 38, features: [] as string[] },
      { id: "flex", name: "Flex", price: 46, features: [] as string[], best: true },
    ],
  },
  {
    id: "leon",
    name: "Seat Leon",
    category: "Compact",
    seats: 5,
    bags: 3,
    transmission: "Manual",
    image: "",
    plans: [
      { id: "basic", name: "Basic", price: 44, features: [] as string[] },
      { id: "flex", name: "Flex", price: 52, features: [] as string[], best: true },
    ],
  },
  {
    id: "2008",
    name: "Peugeot 2008",
    category: "SUV",
    seats: 5,
    bags: 3,
    transmission: "Automatic",
    image: "",
    plans: [
      { id: "basic", name: "Basic", price: 58, features: [] as string[] },
      { id: "flex", name: "Flex", price: 66, features: [] as string[], best: true },
    ],
  },
  {
    id: "jogger",
    name: "Dacia Jogger",
    category: "SUV",
    seats: 7,
    bags: 4,
    transmission: "Manual",
    image: "",
    plans: [
      { id: "basic", name: "Basic", price: 62, features: [] as string[] },
      { id: "flex", name: "Flex", price: 70, features: [] as string[], best: true },
    ],
  },
];

const planDetails: Record<string, { bar: string; rows: [string, string][] }> = {
  basic: {
    bar: "With €1,000 excess",
    rows: [
      ["Cover", "Standard"],
      ["Excess", "€1,000"],
      ["Mileage", "1,200 km included"],
      ["Fuel", "Full to full"],
      ["Cancellation", "Free up to 48 h before"],
    ],
  },
  flex: {
    bar: "Best value · no excess",
    rows: [
      ["Cover", "Full"],
      ["Excess", "€0"],
      ["Mileage", "Unlimited"],
      ["Fuel", "Full to full"],
      ["Cancellation", "Free until pick-up"],
    ],
  },
};

const extrasData = [
  {
    id: "gps",
    name: "GPS Navigation",
    desc: "Europe maps with live traffic",
    price: 6,
    icon: "gps" as IconName,
    quantity: true,
  },
  {
    id: "child",
    name: "Child Seat",
    desc: "Suitable for children 9–18 kg",
    price: 7,
    icon: "seat" as IconName,
    quantity: true,
  },
  {
    id: "driver",
    name: "Additional Driver",
    desc: "Share the driving at any time",
    price: 9,
    icon: "driver" as IconName,
  },
  {
    id: "border",
    name: "Cross-Border Travel",
    desc: "Travel across Spain and Portugal",
    price: 25,
    icon: "globe" as IconName,
    once: true,
  },
];

// Search (page 1) stands on its own. After it, three steps; "Details" covers driver (5) and payment (6).
const steps = [
  { id: 3, label: "Car", pages: [3] },
  { id: 4, label: "Extras", pages: [4] },
  { id: 5, label: "Details", pages: [5, 6] },
];
const isV2 = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("v2");
const times = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"];
const shortDate = (value: string) =>
  value
    ? new Date(`${value}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })
    : "Add date";
const months = [
  { name: "March 2026", year: 2026, month: 2 },
  { name: "April 2026", year: 2026, month: 3 },
];

const dateKey = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const prettyDate = (value: string) =>
  value
    ? new Date(`${value}T12:00:00`).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Select date";

function Calendar({
  start,
  end,
  onSelect,
}: {
  start: string;
  end: string;
  onSelect: (d: string) => void;
}) {
  return (
    <div className="calendar-wrap">
      {months.map((mo) => {
        const first = new Date(mo.year, mo.month, 1).getDay();
        const offset = first === 0 ? 6 : first - 1;
        const days = new Date(mo.year, mo.month + 1, 0).getDate();
        return (
          <div className="month" key={mo.name}>
            <div className="month-title">{mo.name}</div>
            <div className="weekdays">
              {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
            <div className="days">
              {Array.from({ length: offset }, (_, i) => (
                <span key={`x${i}`} />
              ))}
              {Array.from({ length: days }, (_, i) => {
                const d = dateKey(mo.year, mo.month, i + 1);
                const selected = d === start || d === end;
                const inRange = !!(start && end && d > start && d < end);
                const disabled = d < "2026-03-16";
                return (
                  <button
                    type="button"
                    key={d}
                    disabled={disabled}
                    className={`${selected ? "selected" : ""} ${inRange ? "in-range" : ""} ${start && end && end > start && d === start ? "range-start" : ""} ${start && end && end > start && d === end ? "range-end" : ""}`}
                    onClick={() => onSelect(d)}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

type DropdownOption = { value: string; label: string };
function Dropdown({
  label,
  value,
  options,
  onChange,
  variant = "pill",
  invalid,
}: {
  label: string;
  value: string;
  options: DropdownOption[];
  onChange: (v: string) => void;
  variant?: "pill" | "field" | "text";
  invalid?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(() => setOpen(false));
  const boxRef = useClickOutside(open, closeRef.current);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const current = options.find((o) => o.value === value) ?? options[0];
  useEffect(() => {
    if (!open) return;
    const sel = listRef.current?.querySelector<HTMLElement>('[aria-selected="true"]') ?? listRef.current?.querySelector<HTMLElement>("button");
    sel?.focus();
  }, [open]);
  const onListKey = (e: React.KeyboardEvent) => {
    const items = Array.from(listRef.current?.querySelectorAll<HTMLElement>("button") ?? []);
    const i = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[Math.min(items.length - 1, i + 1)]?.focus(); }
    if (e.key === "ArrowUp") { e.preventDefault(); items[Math.max(0, i - 1)]?.focus(); }
    if (e.key === "Escape" || e.key === "Tab") { setOpen(false); if (e.key === "Escape") triggerRef.current?.focus(); }
  };
  return (
    <div className={`dd dd-${variant}`} ref={boxRef}>
      <button
        ref={triggerRef}
        type="button"
        className={`dd-trigger ${open ? "open" : ""} ${invalid ? "error" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${current?.label}`}
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => { if (e.key === "ArrowDown" && !open) { e.preventDefault(); setOpen(true); } }}
      >
        {variant === "text" && <Icon name="sort" size={16} />}
        <span>
          {variant === "text" && <span className="dd-prefix">{label} </span>}
          {current?.label}
        </span>
        <Icon name="chevron" size={16} />
      </button>
      {open && (
        <div className="dd-panel" role="listbox" aria-label={label} ref={listRef} onKeyDown={onListKey}>
          {options.map((o) => (
            <button
              type="button"
              role="option"
              key={o.value}
              aria-selected={o.value === value}
              onClick={() => { onChange(o.value); setOpen(false); triggerRef.current?.focus(); }}
            >
              <span>{o.label}</span>
              {o.value === value && <Icon name="check" size={15} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function LocationSelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const closeRef = useRef(() => setOpen(false));
  const boxRef = useClickOutside(open, closeRef.current);
  const q = search.trim().toLowerCase();
  const found = locations.filter(
    (l) => !q || `${l.city} ${l.detail}`.toLowerCase().split(/[\s,]+/).some((w) => w.startsWith(q)),
  );
  return (
    <div className="location-control" ref={boxRef}>
      <span className="out-label" id={`${label.replace(/\W/g, "")}-label`}>{label}</span>
      <button
        type="button"
        className={`select-field float ${open ? "active" : ""} ${value ? "filled" : ""}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-labelledby={`${label.replace(/\W/g, "")}-label`}
      >
        <span className="field-icon">
          <Icon name="pin" />
        </span>
        <span className="field-copy">
          <strong className={value ? "" : "placeholder"}>{value || "Airport, city or address"}</strong>
        </span>
        <Icon name="chevron" />
      </button>
      {open && (
        <div className="dropdown-panel">
          <div className="search-box">
            <Icon name="search" size={18} />
            <input
              autoFocus={typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search locations"
              aria-label="Search locations"
            />
          </div>
          <div className="location-results">
            {found.length ? (
              found.map((l) => (
                <button
                  type="button"
                  key={l.city}
                  onClick={() => {
                    onChange(l.city);
                    setOpen(false);
                    setSearch("");
                  }}
                >
                  <span className="result-icon">
                    <Icon name={l.city.includes("Airport") ? "plane" : "pin"} size={18} />
                  </span>
                  <span>
                    <strong>{l.city}</strong>
                    <small>{l.detail}</small>
                  </span>
                  {value === l.city && (
                    <span className="selected-check">
                      <Icon name="check" size={15} />
                    </span>
                  )}
                </button>
              ))
            ) : (
              <div className="empty-state">No locations found. Try another search.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, name, value, onChange, type = "text", placeholder, error, required }: any) {
  return (
    <div className="form-field">
      <label htmlFor={name}>
        {label}
        {required && <span> *</span>}
      </label>
      <input
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        placeholder={placeholder}
        className={error ? "error" : ""}
      />
      {error && <small className="error-message">{error}</small>}
    </div>
  );
}

export default function App() {
  const theme: Theme = "minimal";
  const [step, setStep] = useState(1);
  const [pickup, setPickup] = useState("Lisbon Airport");
  const [differentReturn, setDifferentReturn] = useState(false);
  const [returnLocation, setReturnLocation] = useState("Lisbon Airport");
  const [startDate, setStartDate] = useState("2026-03-19");
  const [endDate, setEndDate] = useState("2026-03-24");
  const [activeDate, setActiveDate] = useState<"start" | "end" | "time" | null>(null);
  const closeDates = useRef(() => setActiveDate(null));
  const searchWrapRef = useClickOutside(activeDate !== null, closeDates.current);
  // Calendar/time panel spans exactly the two date fields on wide screens.
  const [panelBox, setPanelBox] = useState<{ marginLeft: number; width: number } | null>(null);
  useEffect(() => {
    if (activeDate === null) return;
    const measure = () => {
      const wrap = searchWrapRef.current as HTMLElement | null;
      const dates = wrap?.querySelectorAll<HTMLElement>(".sb-date");
      if (!wrap || !dates || dates.length < 2 || window.innerWidth < 900) return setPanelBox(null);
      const w = wrap.getBoundingClientRect();
      const a = dates[0].getBoundingClientRect();
      const b = dates[dates.length - 1].getBoundingClientRect();
      if (Math.abs(a.top - b.top) > 4) return setPanelBox(null);
      setPanelBox({ marginLeft: a.left - w.left, width: b.right - a.left });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeDate, differentReturn]);
  const [pickupTime, setPickupTime] = useState("10:00");
  const [returnTime, setReturnTime] = useState("10:00");
  const [age, setAge] = useState("30–69");
  const [promo, setPromo] = useState("");
  const [promoOpen, setPromoOpen] = useState(false);
  const [promoApplied, setPromoApplied] = useState(false);
  const [sumPromoOpen, setSumPromoOpen] = useState(false);
  const [filters, setFilters] = useState({ category: "All", transmission: "All", seats: "Any" });
  const [sort, setSort] = useState("low");
  const [editSearch, setEditSearch] = useState(false);
  const [detailId, setDetailId] = useState<string | null>(null);
  useEffect(() => {
    if (!detailId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDetailId(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    document.getElementById("car-modal-close")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [detailId]);
  const [vehicleId, setVehicleId] = useState("golf");
  const [planId, setPlanId] = useState("flex");
  const [extras, setExtras] = useState<Record<string, number>>({});
  const [form, setForm] = useState<Record<string, string>>({
    first: "",
    last: "",
    email: "",
    phone: "",
    country: "Portugal",
    flight: "",
    passport: "",
    city: "",
    notes: "",
  });
  const [checks, setChecks] = useState({ terms: false, marketing: false, age: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [payment, setPayment] = useState("card");
  const [payMethod, setPayMethod] = useState<"card" | "paypal" | "applepay">("card");
  const [copied, setCopied] = useState(false);
  const [card, setCard] = useState({ number: "", expiry: "", cvc: "", name: "" });
  const [processing, setProcessing] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const selectedVehicle = vehicles.find((v) => v.id === vehicleId) || vehicles[1];
  const selectedPlan =
    selectedVehicle.plans.find((p) => p.id === planId) || selectedVehicle.plans[0];
  const days = Math.max(
    1,
    Math.round((new Date(endDate).getTime() - new Date(startDate).getTime()) / 86400000),
  );
  const extrasTotal = extrasData.reduce(
    (sum, e) => sum + (extras[e.id] || 0) * e.price * (e.once ? 1 : days),
    0,
  );
  const rentalTotal = selectedPlan.price * days;
  const discount = promoApplied ? Math.round(rentalTotal * 0.1) : 0;
  const baseTotal = rentalTotal + extrasTotal - discount;
  // Paying the full amount now earns a small discount (shown on the payment step only).
  const payNowSave = Math.round(baseTotal * 0.03);
  const payNowDiscount = step === 6 && payment === "card" ? payNowSave : 0;
  const total = baseTotal - payNowDiscount;
  const visibleVehicles = vehicles.filter(
    (v) =>
      (filters.category === "All" || v.category === filters.category) &&
      (filters.transmission === "All" || v.transmission === filters.transmission) &&
      (filters.seats === "Any" || v.seats >= Number(filters.seats)),
  );
  const fromPrice = (v: (typeof vehicles)[number]) => Math.min(...v.plans.map((p) => p.price));
  if (sort === "low") visibleVehicles.sort((a, b) => fromPrice(a) - fromPrice(b));
  if (sort === "high") visibleVehicles.sort((a, b) => fromPrice(b) - fromPrice(a));

  const selectDate = (d: string) => {
    if (activeDate === "start" || !startDate || d <= startDate) {
      setStartDate(d);
      if (d >= endDate) setEndDate("");
      setActiveDate("end");
      document.getElementById("return-date-field")?.focus();
    } else {
      setEndDate(d);
      setActiveDate("time");
    }
  };
  const choosePlan = (vId: string, pId: string) => {
    setVehicleId(vId);
    setPlanId(pId);
    setStep(4);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const go = (n: number) => {
    setStep(n);
    setActiveDate(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const updateExtra = (id: string, delta: number) =>
    setExtras((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) + delta) }));
  const validateDriver = () => {
    const e: Record<string, string> = {};
    if (!form.first.trim()) e.first = "Enter your first name";
    if (!form.last.trim()) e.last = "Enter your last name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address";
    if (form.phone.replace(/\D/g, "").length < 8) e.phone = "Enter a valid phone number";
    if (!form.country) e.country = "Select your country";
    if (!checks.terms) e.terms = "You must accept the terms to continue";
    if (!checks.age) e.ageCheck = "Please confirm you meet the driver requirements";
    setErrors(e);
    if (!Object.keys(e).length) go(6);
  };
  const completeBooking = () => {
    if (
      payment !== "arrival" && payMethod === "card" &&
      (card.number.replace(/\s/g, "").length < 16 || !card.expiry || !card.cvc)
    ) {
      setErrors({ payment: "Please complete all card details" });
      return;
    }
    setErrors({});
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setConfirmed(true);
    }, 1300);
  };

  const Summary = ({ compact = false }: { compact?: boolean }) => (
    <aside className={`summary-card ${compact ? "compact" : ""}`}>
      <div className="summary-heading">
        <h3>Booking summary</h3>
      </div>
      <div className="summary-car">
        <img src={`/cars/${selectedVehicle.id}.jpg`} alt={selectedVehicle.name} />
        <div>
          <strong>{selectedVehicle.name}</strong>
          <span>{selectedPlan.name} plan</span>
        </div>
      </div>
      <div className="route-line">
        <div className="route-dots">
          <i />
          <i />
        </div>
        <div>
          <span>
            <strong>{pickup}</strong>
            <small>
              {prettyDate(startDate)}, {pickupTime}
            </small>
          </span>
          <span>
            <strong>{differentReturn ? returnLocation : pickup}</strong>
            <small>
              {prettyDate(endDate)}, {returnTime}
            </small>
          </span>
        </div>
      </div>
      <div className="sum-section">
        <h4>{selectedPlan.name} plan includes</h4>
        {(planDetails[selectedPlan.id]?.rows ?? []).map(([k, v]) => (
          <p key={k}>
            <span>{k}</span>
            <span className="sum-val">{v}</span>
          </p>
        ))}
      </div>
      <div className="sum-section">
        <p>
          <span>Car rental ({days} days)</span>
          <strong>€{rentalTotal}</strong>
        </p>
      </div>
      {extrasTotal > 0 && (
        <div className="sum-section">
          <h4>Extras</h4>
          {extrasData
            .filter((e) => extras[e.id])
            .map((e) => (
              <p key={e.id}>
                <span>
                  {e.name}
                  {extras[e.id] > 1 ? ` × ${extras[e.id]}` : ""}
                </span>
                <strong>€{extras[e.id] * e.price * (e.once ? 1 : days)}</strong>
              </p>
            ))}
        </div>
      )}
      <div className="sum-promo">
        <button
          type="button"
          className="sum-promo-toggle"
          aria-expanded={sumPromoOpen || promoApplied}
          onClick={() => setSumPromoOpen(!sumPromoOpen)}
        >
          <Icon name="tagline" size={18} />
          <span>Apply promo code</span>
          <Icon name="chevron" size={16} />
        </button>
        {sumPromoOpen && !promoApplied && (
          <div className="promo-input">
            <input
              autoFocus
              value={promo}
              onChange={(e) => setPromo(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && promo.trim()) setPromoApplied(true);
              }}
              placeholder="Promo code"
              aria-label="Promo code"
            />
            <button type="button" onClick={() => promo.trim() && setPromoApplied(true)}>
              Apply
            </button>
          </div>
        )}
        {promoApplied && (
          <div className="promo-success">
            <Icon name="check" size={16} />
            <span>
              <strong>{promo.toUpperCase()}</strong> applied
            </span>
            <button
              type="button"
              aria-label="Remove promo"
              onClick={() => {
                setPromoApplied(false);
                setPromo("");
              }}
            >
              <Icon name="close" size={15} />
            </button>
          </div>
        )}
      </div>
      <div className="price-lines">
        {discount > 0 && (
          <p className="discount">
            <span>
              Promo <b>{promo.toUpperCase()}</b>
            </span>
            <strong>−€{discount}</strong>
          </p>
        )}
        {payNowDiscount > 0 && (
          <p className="discount">
            <span>Pay-now discount</span>
            <strong>−€{payNowDiscount}</strong>
          </p>
        )}
      </div>
      <div className="total-line">
        <span>
          Total <small>Taxes included</small>
        </span>
        <strong>€{total}</strong>
      </div>
      <div className="secure-note">
        <span className="secure-icon">
          <Icon name="shield" size={18} />
        </span>
        <span className="secure-copy">
          <strong>Free cancellation</strong>
          <small>Up to 48h before pickup</small>
        </span>
      </div>
    </aside>
  );

  useEffect(() => {
    if (!editSearch) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) setEditSearch(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.getElementById("search-overlay-close")?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [editSearch]);
  const addDays = (iso: string, n: number) =>
    new Date(Date.parse(`${iso}T12:00:00`) + n * 864e5).toISOString().slice(0, 10);
  const searchReady = !!pickup && !!endDate && endDate > startDate;

  const renderSearchV2 = (overlay = false) => (
    <section className={`step-section v2-search ${overlay ? "in-overlay" : ""}`}>
      <h1 className="v2-title">Where and when do you need a car?</h1>

      <div
        className="v2-ticket-wrap"
        ref={searchWrapRef}
        onKeyDown={(event) => {
          if (event.key === "Escape" && activeDate) {
            event.preventDefault();
            document.getElementById(activeDate === "end" ? "return-date-field" : "collection-date-field")?.focus();
            setActiveDate(null);
          }
        }}
      >
        <div className="v2-ticket">
          <div className="v2-stop">
            <LocationSelect
              label="Pick-up"
              value={pickup}
              onChange={(v) => {
                setPickup(v);
                if (!differentReturn) setReturnLocation(v);
              }}
            />
            <button
              id="collection-date-field"
              type="button"
              className={`v2-when ${activeDate === "start" || activeDate === "time" ? "active" : ""}`}
              aria-expanded={activeDate === "start"}
              aria-controls="booking-calendar"
              onClick={() => setActiveDate(activeDate === "start" ? null : "start")}
            >
              {shortDate(startDate)} <span>{pickupTime}</span>
            </button>
          </div>

          <div className="v2-road" aria-hidden="true">
            <i className="v2-dot" />
            <span className="v2-line" />
            <b className="v2-days" key={endDate ? days : "none"}>
              {endDate ? `${days} ${days === 1 ? "day" : "days"}` : "Pick a return date"}
            </b>
            <span className="v2-line" />
            <i className="v2-dot" />
          </div>

          <div className="v2-stop v2-stop-end">
            <LocationSelect
              label="Return"
              value={returnLocation}
              onChange={(v) => {
                setReturnLocation(v);
                setDifferentReturn(v !== pickup);
              }}
            />
            <button
              id="return-date-field"
              type="button"
              className={`v2-when ${activeDate === "end" ? "active" : ""}`}
              aria-expanded={activeDate === "end"}
              aria-controls="booking-calendar"
              onClick={() => setActiveDate(activeDate === "end" ? null : "end")}
            >
              {endDate ? (
                <>
                  {shortDate(endDate)} <span>{returnTime}</span>
                </>
              ) : (
                "Add date"
              )}
            </button>
          </div>

          <div className="v2-bar">
            <div className="v2-lengths" role="group" aria-label="Trip length">
              {([
                [3, "3 days"],
                [7, "1 week"],
                [14, "2 weeks"],
              ] as const).map(([n, label]) => (
                <button
                  type="button"
                  key={n}
                  aria-pressed={!!endDate && days === n}
                  onClick={() => {
                    setEndDate(addDays(startDate, n));
                    setActiveDate(null);
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
            <label className="v2-age">
              <input
                type="checkbox"
                checked={age !== "18–24"}
                onChange={(e) => setAge(e.target.checked ? "25–29" : "18–24")}
              />
              <span className="v2-box" aria-hidden="true">
                <Icon name="check" size={14} />
              </span>
              Driver is 25 or older
            </label>
            <button
              id="search-go"
              className="v2-go"
              disabled={!searchReady}
              onClick={() => (overlay ? setEditSearch(false) : go(3))}
            >
              {overlay ? "Update search" : `Show ${vehicles.length} cars`} <Icon name="arrow" />
            </button>
          </div>
        </div>

        {renderDatePanel()}
      </div>

      <div className="v2-foot">
        <p className="v2-note" aria-live="polite">
          {age === "18–24" ? (
            "A young driver fee may apply. You'll see it with each car."
          ) : (
            <>
              <Icon name="check" size={16} /> Free cancellation up to 48 hours before pick-up
            </>
          )}
        </p>
        <div className="promo-area">
          {!promoOpen && !promoApplied && (
            <button type="button" className="text-button" onClick={() => setPromoOpen(true)}>
              Add promo code
            </button>
          )}
          {promoOpen && !promoApplied && (
            <div className="promo-input">
              <input autoFocus value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Promo code" aria-label="Promo code" />
              <button type="button" onClick={() => promo && setPromoApplied(true)}>
                Apply
              </button>
            </div>
          )}
          {promoApplied && (
            <div className="promo-success">
              <Icon name="check" size={16} />
              <span>
                <strong>{promo.toUpperCase()}</strong> applied
              </span>
              <button
                type="button"
                aria-label="Remove promo"
                onClick={() => {
                  setPromoApplied(false);
                  setPromo("");
                  setPromoOpen(false);
                }}
              >
                <Icon name="close" size={15} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );

  const renderDatePanel = () => (
    <>
            {activeDate && (
              <div id="booking-calendar" role="region" aria-label={activeDate === "time" ? "Choose times" : "Choose rental dates"} className="sb-panel" style={panelBox ?? undefined}>
                <div className="sb-panel-head">
                  <p aria-live="polite">
                    {activeDate === "start"
                      ? "Choose your pick-up date"
                      : activeDate === "end"
                        ? "Now choose your return date"
                        : `${shortDate(startDate)} – ${shortDate(endDate)} · ${days} days. Now choose your times`}
                  </p>
                  <button
                    type="button"
                    aria-label="Close"
                    className="sb-close"
                    onClick={() => {
                      document.getElementById("collection-date-field")?.focus();
                      setActiveDate(null);
                    }}
                  >
                    <Icon name="close" />
                  </button>
                </div>
                {activeDate === "time" ? (
                  <div className="time-pick">
                    {([
                      ["Pick-up time", pickupTime, setPickupTime],
                      ["Return time", returnTime, setReturnTime],
                    ] as const).map(([label, value, set], gi) => (
                      <fieldset key={label}>
                        <legend>
                          {label} <span>{shortDate(gi === 0 ? startDate : endDate)}</span>
                        </legend>
                        <div className="time-grid">
                          {times.map((t) => (
                            <button type="button" key={t} aria-pressed={value === t} onClick={() => set(t)}>
                              {t}
                            </button>
                          ))}
                        </div>
                      </fieldset>
                    ))}
                    <div className="time-actions">
                      <button type="button" className="secondary" onClick={() => setActiveDate("start")}>
                        Change dates
                      </button>
                      <button
                        type="button"
                        className="primary"
                        onClick={() => {
                          setActiveDate(null);
                          document.getElementById("search-go")?.focus();
                        }}
                      >
                        Done
                      </button>
                    </div>
                  </div>
                ) : (
                  <Calendar start={startDate} end={endDate} onSelect={selectDate} />
                )}
              </div>
            )}
    </>
  );

  const renderSearch = (overlay = false) => (
        <section className={`step-section search-step ${overlay ? "in-overlay" : ""}`}>
          <div className="section-title">
            <h1>Where and when are you going?</h1>
            <p>Pick-up place, dates and times. You'll see every available car next.</p>
          </div>

          <div
            className="search-wrap"
            ref={searchWrapRef}
            onKeyDown={(event) => {
              if (event.key === "Escape" && activeDate) {
                event.preventDefault();
                document.getElementById(activeDate === "end" ? "return-date-field" : "collection-date-field")?.focus();
                setActiveDate(null);
              }
            }}
          >
            <div className="search-bar">
              <div className={`sb-places ${differentReturn ? "two" : ""}`}>
                <div className="sb-loc">
                  <LocationSelect
                    label="Pick-up location"
                    value={pickup}
                    onChange={(v) => {
                      setPickup(v);
                      if (!differentReturn) setReturnLocation(v);
                    }}
                  />
                </div>
                {differentReturn && (
                  <div className="sb-loc sb-loc-return">
                    <LocationSelect label="Return location" value={returnLocation} onChange={setReturnLocation} />
                  </div>
                )}
              </div>
              {(["start", "end"] as const).map((which) => {
                const isStart = which === "start";
                const open = activeDate === which || (activeDate === "time" && isStart);
                return (
                  <div className="sb-date" key={which}>
                    <label className="out-label" htmlFor={isStart ? "collection-date-field" : "return-date-field"}>{isStart ? "Pick-up date & time" : "Return date & time"}</label>
                    <button
                      id={isStart ? "collection-date-field" : "return-date-field"}
                      type="button"
                      className={`date-field float ${open ? "active" : ""} ${(isStart ? startDate : endDate) ? "filled" : ""}`}
                      aria-expanded={activeDate === which}
                      aria-controls="booking-calendar"
                      onClick={() => setActiveDate(activeDate === which ? null : which)}
                    >
                      <Icon name="calendar" />
                      <span className="field-copy">
                        <strong>
                          {shortDate(isStart ? startDate : endDate)}
                          {(isStart ? startDate : endDate) && <span className="date-time">{isStart ? pickupTime : returnTime}</span>}
                        </strong>
                      </span>
                    </button>
                  </div>
                );
              })}
              <button
                className="primary sb-go"
                disabled={!pickup || !endDate || endDate <= startDate || (differentReturn && !returnLocation)}
                onClick={() => (overlay ? setEditSearch(false) : go(3))}
              >
                {overlay ? "Search" : "Show cars"} <Icon name="arrow" />
              </button>
            </div>

            {renderDatePanel()}
          </div>

          <div className="search-options">
            <label className="toggle-row">
              <button
                type="button"
                role="switch"
                aria-label="Return to a different location"
                aria-checked={differentReturn}
                className={`toggle ${differentReturn ? "on" : ""}`}
                onClick={() => {
                  setDifferentReturn(!differentReturn);
                  if (differentReturn) setReturnLocation(pickup);
                }}
              >
                <span />
              </button>
              <span>Return to a different location</span>
            </label>
            <div className="search-extras">
            <div className="age-wrap">
              <label className="age-check">
                <input type="checkbox" checked={age !== "18–24"} aria-describedby="age-note" onChange={(e) => setAge(e.target.checked ? "25–29" : "18–24")} />
                <span className="age-box" aria-hidden="true"><Icon name="check" size={14} /></span>
                <span>I am at least 25 years old</span>
              </label>
              <p id="age-note" className={`age-note ${age === "18–24" ? "show" : ""}`} aria-live="polite">
                {age === "18–24" ? "A young driver fee may apply. You'll see it with each car." : "\u00a0"}
              </p>
            </div>
            <div className="promo-area">
              {!promoOpen && !promoApplied && (
                <button type="button" className="text-button" onClick={() => setPromoOpen(true)}>
                  Add promo code
                </button>
              )}
              {promoOpen && !promoApplied && (
                <div className="promo-input">
                  <input autoFocus value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Promo code" aria-label="Promo code" />
                  <button type="button" onClick={() => promo && setPromoApplied(true)}>
                    Apply
                  </button>
                </div>
              )}
              {promoApplied && (
                <div className="promo-success">
                  <Icon name="check" size={16} />
                  <span>
                    <strong>{promo.toUpperCase()}</strong> applied
                  </span>
                  <button
                    type="button"
                    aria-label="Remove promo"
                    onClick={() => {
                      setPromoApplied(false);
                      setPromo("");
                      setPromoOpen(false);
                    }}
                  >
                    <Icon name="close" size={15} />
                  </button>
                </div>
              )}
            </div>
            </div>
          </div>

          <div className="step-actions search-actions">
            <span className="reassure">
              <Icon name="check" size={16} /> Free cancellation up to 48 hours before pick-up
            </span>
            <button
              id="search-go"
              className="primary"
              disabled={!pickup || !endDate || endDate <= startDate || (differentReturn && !returnLocation)}
              onClick={() => (overlay ? setEditSearch(false) : go(3))}
            >
              {overlay ? "Search" : "Show cars"} <Icon name="arrow" />
            </button>
          </div>
        </section>
  );

  const stepContent = useMemo(() => {
    if (step === 1) return isV2 ? renderSearchV2() : renderSearch();

    if (step === 3) {
      const clearFilters = () => setFilters({ category: "All", transmission: "All", seats: "Any" });
      return (
        <section className="step-section car-step">
          <div className="section-title">
            <h1>Choose your car</h1>
            <p>
              {days} days. Prices include taxes and standard protection.
            </p>
          </div>
          <div className="car-toolbar">
            <div className="toolbar-left">
            <div className="chip-group" role="radiogroup" aria-label="Car type">
              {["All", "Economy", "Compact", "SUV"].map((c) => (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={filters.category === c}
                  className={`chip ${filters.category === c ? "on" : ""}`}
                  onClick={() => setFilters({ ...filters, category: c })}
                >
                  {c === "All" ? "All cars" : c}
                </button>
              ))}
            </div>
            <p className="car-count" aria-live="polite">
              {visibleVehicles.length} {visibleVehicles.length === 1 ? "car" : "cars"} available
            </p>
            </div>
            <div className="toolbar-selects">
              <Dropdown
                label="Sort by"
                variant="text"
                value={sort}
                onChange={setSort}
                options={[
                  { value: "low", label: "Lowest price" },
                  { value: "high", label: "Highest price" },
                ]}
              />
              <Dropdown
                label="Gearbox"
                value={filters.transmission}
                onChange={(v) => setFilters({ ...filters, transmission: v })}
                options={[
                  { value: "All", label: "Any gearbox" },
                  { value: "Manual", label: "Manual" },
                  { value: "Automatic", label: "Automatic" },
                ]}
              />
              <Dropdown
                label="Seats"
                value={filters.seats}
                onChange={(v) => setFilters({ ...filters, seats: v })}
                options={[
                  { value: "Any", label: "Any seats" },
                  { value: "4", label: "4+ seats" },
                  { value: "5", label: "5+ seats" },
                  { value: "7", label: "7 seats" },
                ]}
              />
            </div>
          </div>
          <div className="car-grid">
            {visibleVehicles.length ? (
              visibleVehicles.map((v) => (
                <article
                  className="car-card"
                  key={v.id}
                  onClick={(e) => {
                    if (!(e.target as HTMLElement).closest(".rate")) setDetailId(v.id);
                  }}
                >
                  <div className="car-stage">
                    <img
                      src={`/cars/${v.id}.jpg`}
                      alt={`${v.name}, side view`}
                      onError={(e) => e.currentTarget.parentElement?.classList.add("no-image")}
                    />
                    <span className="car-placeholder" aria-hidden="true">
                      <Icon name="car" size={40} />
                    </span>
                  </div>
                  <header className="car-head">
                    <h2>{v.name}</h2>
                    <ul className="car-specs inline" aria-label="Car details">
                      <li title={`${v.seats} seats`}>
                        <Icon name="user" size={16} />
                        <span aria-hidden="true">{v.seats}</span>
                        <span className="sr-only">{v.seats} seats</span>
                      </li>
                      <li title={`${v.bags} ${v.bags === 1 ? "bag" : "bags"}`}>
                        <Icon name="bag" size={16} />
                        <span aria-hidden="true">{v.bags}</span>
                        <span className="sr-only">{v.bags} {v.bags === 1 ? "bag" : "bags"}</span>
                      </li>
                      <li title={`${v.transmission} gearbox`}>
                        <Icon name="gear" size={16} />
                        {v.transmission === "Automatic" ? "Auto" : "Manual"}
                      </li>
                    </ul>
                  </header>
                  <div className={`rate-options ${v.plans.length === 1 ? "one" : ""}`}>
                    {v.plans.map((p) => (
                      <button
                        type="button"
                        key={p.id}
                        className={`rate ${p.best ? "best" : ""} ${"save" in p && p.save ? "has-deal" : ""}`}
                        onClick={() => choosePlan(v.id, p.id)}
                        aria-label={`${p.name}: €${p.price} per day, €${p.price * days} total`}
                      >
                        <span className="rate-top">
                          <span className="rate-name">{p.name}</span>
                          {"save" in p && p.save ? (
                            <span className="rate-badge" aria-label={`Save ${p.save}%`}>
                              <Icon name="tag" size={12} />
                              -{p.save}%
                            </span>
                          ) : null}
                          </span>
                        <span className="rate-price">
                          <b>€{p.price}</b>
                          <small>/day</small>
                        </span>
                        <span className="rate-was">
                          {"save" in p && p.save ? (
                            <>
                              <s aria-label={`Was €${Math.round((p.price * days) / (1 - p.save / 100))}`}>€{Math.round((p.price * days) / (1 - p.save / 100))} total</s>{" "}
                            </>
                          ) : null}
                          €{p.price * days} total
                        </span>
                      </button>
                    ))}
                  </div>
                </article>
              ))
            ) : (
              <div className="empty-cars">
                <Icon name="car" size={30} />
                <h3>No cars match these filters</h3>
                <p>Try removing a filter to see more cars.</p>
                <button className="secondary" onClick={clearFilters}>
                  Clear filters
                </button>
              </div>
            )}
          </div>
          {detailId &&
            (() => {
              const list = visibleVehicles.length ? visibleVehicles : vehicles;
              const idx = Math.max(0, list.findIndex((x) => x.id === detailId));
              const v = list[idx];
              const move = (d: number) => setDetailId(list[(idx + d + list.length) % list.length].id);
              return (
                <div className="modal-backdrop" onClick={() => setDetailId(null)}>
                  <div
                    className="car-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="car-modal-title"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button id="car-modal-close" type="button" className="cm-close" aria-label="Close details" onClick={() => setDetailId(null)}>
                      <Icon name="close" size={22} />
                    </button>
                    <div className="cm-body">
                      <div className="cm-car">
                        <h2 id="car-modal-title">
                          {v.name} <span>or similar</span>
                        </h2>
                        <ul className="car-specs">
                          <li title={`${v.seats} seats`}>
                            <Icon name="user" size={16} /> {v.seats} seats
                          </li>
                          <li title={`${v.bags} bags`}>
                            <Icon name="bag" size={16} /> {v.bags} {v.bags === 1 ? "bag" : "bags"}
                          </li>
                          <li>
                            <Icon name="gear" size={16} /> {v.transmission}
                          </li>
                        </ul>
                        <div className="car-stage cm-stage" key={v.id}>
                          <img
                            src={`/cars/${v.id}.jpg`}
                            alt={`${v.name}, side view`}
                            onError={(e) => e.currentTarget.parentElement?.classList.add("no-image")}
                          />
                          <span className="car-placeholder" aria-hidden="true">
                            <Icon name="car" size={56} />
                          </span>
                        </div>
                      </div>
                      <div className="cm-plans">
                        {[...v.plans].reverse().map((p) => {
                          const d = planDetails[p.id];
                          return (
                            <section className={`cm-plan ${p.best ? "best" : ""}`} key={p.id} aria-label={`${p.name} rate`}>
                              <div className="cm-bar">{d.bar}</div>
                              <h3>{p.name}</h3>
                              <dl>
                                {d.rows.map(([k, val]) => (
                                  <div key={k}>
                                    <dt>{k}</dt>
                                    <dd className={k === "Excess" ? (val === "€0" ? "good" : "warn") : ""}>{val}</dd>
                                  </div>
                                ))}
                              </dl>
                              <div className="cm-foot">
                                <div>
                                  <span className="cm-price">
                                    <b>€{p.price}</b>
                                    <small>/day</small>
                                  </span>
                                  <span className="cm-total">€{p.price * days} total</span>
                                </div>
                                <button
                                  type="button"
                                  className={p.best ? "primary" : "secondary"}
                                  onClick={() => {
                                    setDetailId(null);
                                    choosePlan(v.id, p.id);
                                  }}
                                >
                                  Select
                                </button>
                              </div>
                            </section>
                          );
                        })}
                      </div>
                    </div>
                    <div className="cm-strip">
                      <button type="button" className="cm-nav" aria-label="Previous car" onClick={() => move(-1)}>
                        <Icon name="arrow" size={20} />
                      </button>
                      <div className="cm-thumbs">
                        {list.map((x) => (
                          <button
                            type="button"
                            key={x.id}
                            className={`cm-thumb ${x.id === v.id ? "on" : ""}`}
                            aria-label={x.name}
                            aria-current={x.id === v.id ? "true" : undefined}
                            onClick={() => setDetailId(x.id)}
                          >
                            <img
                              src={`/cars/${x.id}.jpg`}
                              alt=""
                              onError={(e) => e.currentTarget.parentElement?.classList.add("no-image")}
                            />
                            <Icon name="car" size={22} />
                          </button>
                        ))}
                      </div>
                      <button type="button" className="cm-nav" aria-label="Next car" onClick={() => move(1)}>
                        <Icon name="arrow" size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
        </section>
      );
    }

    if (step === 4)
      return (
        <section className="step-section">
          <div className="section-title">
            <span className="eyebrow">Step 3 of 5</span>
            <h1>Make your trip easier</h1>
            <p>Add only what you need. You can remove extras at any time.</p>
          </div>
          <div className="with-summary">
            <div>
              <div className="extras-list">
                {extrasData.map((extra) => {
                  const count = extras[extra.id] || 0;
                  return (
                    <article className={`extra-row ${count ? "added" : ""}`} key={extra.id}>
                      <span className="extra-icon">
                        <Icon name={extra.icon} />
                      </span>
                      <div className="extra-copy">
                        <h3>{extra.name}</h3>
                        <p>{extra.desc}</p>
                      </div>
                      <div className="extra-price">
                        <strong>€{extra.price}</strong>
                        <small>{extra.once ? "per rental" : "per day"}</small>
                      </div>
                      {extra.quantity ? (
                        <div className="quantity">
                          <button
                            onClick={() => updateExtra(extra.id, -1)}
                            aria-label={`Remove ${extra.name}`}
                            disabled={!count}
                          >
                            <Icon name="minus" size={15} />
                          </button>
                          <span aria-live="polite">{count}</span>
                          <button
                            onClick={() => updateExtra(extra.id, 1)}
                            aria-label={`Add ${extra.name}`}
                          >
                            <Icon name="plus" size={15} />
                          </button>
                        </div>
                      ) : (
                        <button
                          className={`add-button ${count ? "active" : ""}`}
                          onClick={() => updateExtra(extra.id, count ? -1 : 1)}
                          aria-label={count ? `Remove ${extra.name}` : `Add ${extra.name}`}
                        >
                          {count ? "Remove" : "Add"}
                        </button>
                      )}
                    </article>
                  );
                })}
              </div>
              <div className="step-actions">
                <button className="secondary" onClick={() => go(3)}>
                  Back
                </button>
                <button className="primary" onClick={() => go(5)}>
                  Driver details <Icon name="arrow" />
                </button>
              </div>
            </div>
            {Summary({})}
          </div>
        </section>
      );

    if (step === 5)
      return (
        <section className="step-section">
          <div className="section-title">
            <span className="eyebrow">Step 4 of 5</span>
            <h1>Who will be driving?</h1>
            <p>Enter details exactly as shown on the driver's licence.</p>
          </div>
          <div className="with-summary">
            <div>
              <div className="form-card">
                <div className="form-grid">
                  <Field
                    label="First name"
                    name="first"
                    value={form.first}
                    required
                    error={errors.first}
                    onChange={(e: any) => setForm({ ...form, first: e.target.value })}
                  />
                  <Field
                    label="Last name"
                    name="last"
                    value={form.last}
                    required
                    error={errors.last}
                    onChange={(e: any) => setForm({ ...form, last: e.target.value })}
                  />
                  <Field
                    label="Email address"
                    name="email"
                    type="email"
                    value={form.email}
                    required
                    error={errors.email}
                    placeholder="you@example.com"
                    onChange={(e: any) => setForm({ ...form, email: e.target.value })}
                  />
                  <Field
                    label="Phone number"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    required
                    error={errors.phone}
                    placeholder="+351 912 345 678"
                    onChange={(e: any) => setForm({ ...form, phone: e.target.value })}
                  />
                  <div className="form-field">
                    <label id="country-label">
                      Country <span>*</span>
                    </label>
                    <Dropdown
                      label="Country"
                      variant="field"
                      value={form.country}
                      invalid={!!errors.country}
                      onChange={(v) => setForm({ ...form, country: v })}
                      options={["Portugal", "United Kingdom", "France", "Germany", "Spain", "United States"].map((c) => ({ value: c, label: c }))}
                    />
                  </div>
                  <Field
                    label="City"
                    name="city"
                    value={form.city}
                    placeholder="Optional"
                    onChange={(e: any) => setForm({ ...form, city: e.target.value })}
                  />
                </div>
                <div className="form-grid second">
                  <Field
                    label="Flight number"
                    name="flight"
                    value={form.flight}
                    placeholder="e.g. TP1363"
                    onChange={(e: any) => setForm({ ...form, flight: e.target.value })}
                  />
                  <Field
                    label="Passport number"
                    name="passport"
                    value={form.passport}
                    placeholder="Optional"
                    onChange={(e: any) => setForm({ ...form, passport: e.target.value })}
                  />
                  <div className="form-field full">
                    <label>Additional notes</label>
                    <textarea
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Anything we should know?"
                    />
                  </div>
                </div>
              </div>
              <div className="consents">
                <label className={`age-check ${errors.terms ? "has-error" : ""}`}>
                  <input
                    type="checkbox"
                    checked={checks.terms}
                    onChange={(e) => setChecks({ ...checks, terms: e.target.checked })}
                  />
                  <span className="age-box" aria-hidden="true"><Icon name="check" size={14} /></span>
                  <span>
                    I accept the <u>Terms & Conditions</u> and <u>Privacy Policy</u>. *
                  </span>
                </label>
                {errors.terms && <small className="error-message">{errors.terms}</small>}
                <label className={`age-check ${errors.ageCheck ? "has-error" : ""}`}>
                  <input
                    type="checkbox"
                    checked={checks.age}
                    onChange={(e) => setChecks({ ...checks, age: e.target.checked })}
                  />
                  <span className="age-box" aria-hidden="true"><Icon name="check" size={14} /></span>
                  <span>
                    I confirm I am 18+ and have held a driving licence for at least 2 years. *
                  </span>
                </label>
                {errors.ageCheck && <small className="error-message">{errors.ageCheck}</small>}
                <label className="age-check">
                  <input
                    type="checkbox"
                    checked={checks.marketing}
                    onChange={(e) => setChecks({ ...checks, marketing: e.target.checked })}
                  />
                  <span className="age-box" aria-hidden="true"><Icon name="check" size={14} /></span>
                  <span>Send me occasional offers and travel inspiration.</span>
                </label>
              </div>
              <div className="step-actions">
                <button className="secondary" onClick={() => go(4)}>
                  Back
                </button>
                <button className="primary" onClick={validateDriver}>
                  Continue to payment <Icon name="arrow" />
                </button>
              </div>
            </div>
            {Summary({})}
          </div>
        </section>
      );

    const cardForm = (
      <div className="card-form">
        <label className="card-number">
          <span>Card number</span>
          <div className="input-with-marks">
            <input
              value={card.number}
              maxLength={19}
              inputMode="numeric"
              placeholder="1234 1234 1234 1234"
              onChange={(e) =>
                setCard({
                  ...card,
                  number: e.target.value
                    .replace(/\D/g, "")
                    .replace(/(.{4})/g, "$1 ")
                    .trim(),
                })
              }
            />
          </div>
        </label>
        <div className="card-row">
          <label>
            <span>Expiration date</span>
            <input
              value={card.expiry}
              maxLength={7}
              inputMode="numeric"
              placeholder="MM / YY"
              onChange={(e) => setCard({ ...card, expiry: e.target.value })}
            />
          </label>
          <label>
            <span>Security code</span>
            <div className="input-with-marks">
              <input
                value={card.cvc}
                maxLength={4}
                inputMode="numeric"
                placeholder="CVC"
                onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, "") })}
              />
              <span className="card-marks cvc" aria-hidden="true">
                <Icon name="card" size={22} />
              </span>
            </div>
          </label>
        </div>
      </div>
    );
    const methodBox = (
                  <div className="method-box">
                    <div className="method-tabs" role="radiogroup" aria-label="Payment method">
                      <button type="button" role="radio" aria-checked={payMethod === "card"} aria-label="Card" className={`method-tab ${payMethod === "card" ? "on" : ""}`} onClick={() => setPayMethod("card")}>
                        <span className="m-radio" />
                        <span className="card-marks inline" aria-hidden="true">
                          <i className="mk visa"><span className="logo-mask" style={{ WebkitMaskImage: "url(/pay/visa.svg)", maskImage: "url(/pay/visa.svg)" }} /></i>
                          <i className="mk mc"><b /><b /></i>
                          <i className="mk amex"><span className="logo-mask" style={{ WebkitMaskImage: "url(/pay/americanexpress.svg)", maskImage: "url(/pay/americanexpress.svg)" }} /></i>
                          <i className="mk disc"><span className="logo-mask" style={{ WebkitMaskImage: "url(/pay/discover.svg)", maskImage: "url(/pay/discover.svg)" }} /></i>
                        </span>
                      </button>
                      <button type="button" role="radio" aria-checked={payMethod === "paypal"} aria-label="PayPal" className={`method-tab ${payMethod === "paypal" ? "on" : ""}`} onClick={() => setPayMethod("paypal")}>
                        <span className="m-radio" />
                        <span className="paypal-full" aria-hidden="true"><span className="logo-mask pp" style={{ WebkitMaskImage: "url(/pay/paypal.svg)", maskImage: "url(/pay/paypal.svg)" }} /><span className="paypal-logo big"><b>Pay</b><i>Pal</i></span></span>
                      </button>
                      <button type="button" role="radio" aria-checked={payMethod === "applepay"} aria-label="Apple Pay" className={`method-tab ${payMethod === "applepay" ? "on" : ""}`} onClick={() => setPayMethod("applepay")}>
                        <span className="m-radio" />
                        <span className="applepay-chip" aria-hidden="true"><span className="logo-mask ap" style={{ WebkitMaskImage: "url(/pay/applepay.svg)", maskImage: "url(/pay/applepay.svg)" }} /></span>
                      </button>
                    </div>
                    <div className="method-body">
                      {payMethod === "card" && cardForm}
                      {payMethod === "paypal" && <p className="paypal-note">You'll log in to PayPal to complete the payment, then come back here.</p>}
                      {payMethod === "applepay" && <p className="paypal-note">You'll confirm the payment with Face ID or Touch ID.</p>}
                    </div>
                  </div>
    );
    if (step === 6 && !confirmed)
      return (
        <section className="step-section">
          <div className="section-title">
            <span className="eyebrow">Step 5 of 5</span>
            <h1>Choose how to pay</h1>
            <p>Your booking is held for 10 minutes while you complete payment.</p>
          </div>
          <div className="with-summary">
            <div>
              <div className="payment-options">
                <label className={payment === "card" ? "selected" : ""}>
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === "card"}
                    onChange={() => setPayment("card")}
                  />
                  <span className="payment-icon">
                    <Icon name="card" />
                  </span>
                  <span>
                    <strong className="pay-title">
                      Pay now
                      <span className="rate-badge" aria-label="Save 3%">
                        <Icon name="tag" size={12} />
                        -3%
                      </span>
                    </strong>
                    <small className="pay-price">
                      <s aria-label={`Was €${baseTotal}`}>€{baseTotal}</s> <b>€{baseTotal - payNowSave}</b>
                    </small>
                  </span>
                  <span className="radio-dot" />
                </label>
                {payment === "card" && methodBox}
                <label className={payment === "partial" ? "selected" : ""}>
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === "partial"}
                    onChange={() => setPayment("partial")}
                  />
                  <span className="payment-icon">
                    <Icon name="card" />
                  </span>
                  <span>
                    <strong>Pay 15% deposit</strong>
                    <small>
                      €{Math.round(baseTotal * 0.15)} now · €{baseTotal - Math.round(baseTotal * 0.15)} at
                      pickup
                    </small>
                  </span>
                  <span className="radio-dot" />
                </label>
                {payment === "partial" && methodBox}
                <label className={payment === "arrival" ? "selected" : ""}>
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === "arrival"}
                    onChange={() => setPayment("arrival")}
                  />
                  <span className="payment-icon">
                    <Icon name="wallet" />
                  </span>
                  <span>
                    <strong>Pay on arrival</strong>
                    <small>€{baseTotal} at pickup · card guarantee required</small>
                  </span>
                  <span className="radio-dot" />
                </label>
              </div>
              {errors.payment && (
                <div className="payment-error">
                  <Icon name="info" size={17} />
                  {errors.payment}
                </div>
              )}
              <div className="step-actions">
                <button className="secondary" onClick={() => go(5)}>
                  Back
                </button>
                <button
                  className="primary pay-button"
                  disabled={processing}
                  onClick={completeBooking}
                >
                  {processing ? (
                    <>
                      <span className="spinner" /> Processing securely…
                    </>
                  ) : (
                    <>
                      {payment !== "arrival" && payMethod === "paypal" ? "Continue to PayPal" : payment !== "arrival" && payMethod === "applepay" ? "Pay with Apple Pay" : "Confirm booking"} · €
                      {payment === "partial"
                        ? Math.round(total * 0.15)
                        : payment === "arrival"
                          ? 0
                          : total}
                    </>
                  )}
                </button>
              </div>
            </div>
            {Summary({})}
          </div>
        </section>
      );

    if (confirmed)
      return (
        <section className="confirmation">
          <div className="success-mark">
            <Icon name="check" size={34} />
          </div>
          <h1>You're all set, {form.first || "Alex"}.</h1>
          <p>
            A confirmation has been sent to <strong>{form.email || "your email"}</strong>.
          </p>
          <div className="reference">
            <span>Booking reference</span>
            <strong>LV-842591</strong>
            <button
              type="button"
              className={copied ? "copied" : ""}
              onClick={() => {
                navigator.clipboard?.writeText("LV-842591");
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
            >
              {copied ? (
                <>
                  <Icon name="check" size={15} /> Copied
                </>
              ) : (
                "Copy"
              )}
            </button>
          </div>
          <div className="confirmation-grid">
            <div className="confirm-main">
              <div className="confirmed-car">
                <img src={`/cars/${selectedVehicle.id}.jpg`} alt={selectedVehicle.name} />
                <div>
                  <span>{selectedPlan.name} plan</span>
                  <h2>{selectedVehicle.name}</h2>
                  <p>
                    <Icon name="user" size={15} />
                    {selectedVehicle.seats} seats <Icon name="bag" size={15} />
                    {selectedVehicle.bags} bags <Icon name="gear" size={15} />
                    {selectedVehicle.transmission}
                  </p>
                </div>
              </div>
              <div className="confirm-route">
                <div>
                  <span className="route-label">Pickup</span>
                  <strong>{pickup}</strong>
                  <p>
                    {prettyDate(startDate)} at {pickupTime}
                  </p>
                </div>
                {isV2 && (
                  <div className="v2-road v2-road-confirm" aria-hidden="true">
                    <i className="v2-dot" />
                    <span className="v2-line" />
                    <b className="v2-days">{days} days</b>
                    <span className="v2-line" />
                    <i className="v2-dot" />
                  </div>
                )}
                <div>
                  <span className="route-label">Return</span>
                  <strong>{differentReturn ? returnLocation : pickup}</strong>
                  <p>
                    {prettyDate(endDate)} at {returnTime}
                  </p>
                </div>
              </div>
              <div className="instruction-block">
                <div>
                  <span>
                    <p>
                      <strong>Meeting point</strong>Follow signs for Rental Cars in Terminal 1.
                      <br />
                      Our desk is beside Exit 4.
                    </p>
                  </span>
                  <span>
                    <p>
                      <strong>Bring these documents</strong>
                    </p>
                    <ul className="doc-list">
                      <li>Driving licence</li>
                      <li>Passport or ID</li>
                      <li>Credit card in the main driver's name</li>
                    </ul>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    return null;
  }, [
    step,
    theme,
    pickup,
    differentReturn,
    returnLocation,
    startDate,
    endDate,
    activeDate,
    pickupTime,
    returnTime,
    age,
    promo,
    promoOpen,
    promoApplied,
    sumPromoOpen,
    copied,
    payMethod,
    filters,
    visibleVehicles,
    vehicleId,
    planId,
    extras,
    form,
    checks,
    errors,
    payment,
    card,
    processing,
    confirmed,
    total,
    days,
    extrasTotal,
    rentalTotal,
    discount,
  ]);

  return (
    <div className={`app-shell ${isV2 ? "v2" : ""}`} data-theme={theme}>
      {!confirmed && step !== 1 && (
        <header className="flow-bar">
          <div className="flow-inner">
            {isV2 ? (
              <div className="trip-summary v2-trip">
                <span className="v2-trip-place">{pickup}</span>
                <span className="v2-trip-road" aria-hidden="true">
                  <i />
                  <b>{days} days</b>
                  <i />
                </span>
                <span className="v2-trip-place">{differentReturn ? returnLocation : pickup}</span>
                <span className="v2-trip-dates">
                  {shortDate(startDate)} – {shortDate(endDate)}
                </span>
                <button type="button" className="trip-change" onClick={() => setEditSearch(true)} aria-haspopup="dialog">
                  Change
                </button>
              </div>
            ) : (
            <div className="trip-summary">
              <span className="trip-item">
                <Icon name="pin" size={16} />
                {pickup}
              </span>
              <span className="trip-item">
                <Icon name="calendar" size={16} />
                {shortDate(startDate)} – {shortDate(endDate)}
              </span>
              <button type="button" className="trip-change" onClick={() => setEditSearch(true)} aria-haspopup="dialog">
                Change
              </button>
            </div>
            )}
            <nav aria-label="Booking steps">
              <ol className="flow-steps">
                {steps.map((st) => {
                  const current = st.pages.includes(step);
                  const done = Math.max(...st.pages) < step;
                  return (
                    <li key={st.id}>
                      <button
                        type="button"
                        className={`flow-step ${current ? "current" : ""} ${done ? "done" : ""}`}
                        aria-current={current ? "step" : undefined}
                        disabled={!done && !current}
                        onClick={() => done && go(st.id)}
                      >
                        <span className="flow-step-bar" aria-hidden="true" />
                        <span className="flow-step-label">
                          {st.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>
        </header>
      )}
      {editSearch && step !== 1 && (
        <div
          className="search-overlay-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setEditSearch(false);
          }}
        >
          <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Change search">
            <button type="button" id="search-overlay-close" className="search-overlay-close" aria-label="Close" onClick={() => setEditSearch(false)}>
              <Icon name="close" size={22} />
            </button>
            {isV2 ? renderSearchV2(true) : renderSearch(true)}
          </div>
        </div>
      )}
      <main className="widget-main">{stepContent}</main>
    </div>
  );
}
