import { useRef, useState } from "react";
import { CalendarBlank as CalendarIcon, Clock, MapPin, User } from "@phosphor-icons/react";
import { shop } from "../data";
import { copy, money, shortDate, type Lang } from "../i18n";
import { isAfterHours, rentalDays, type AgeBand, type Trip } from "../pricing";
import { Calendar } from "./Calendar";
import { Select, Switch } from "./ui";

interface Props {
  lang: Lang;
  trip: Trip;
  today: string;
  wide: boolean;
  onTrip: (patch: Partial<Trip>) => void;
}

const times = Array.from({ length: 33 }, (_, i) => {
  const mins = 6 * 60 + i * 30; // 06:00 to 22:00
  return `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
});

/** The entry: not a numbered step. Collapses into <SearchBar> once cars are shown. */
export function SearchForm({ lang, trip, today, wide, onTrip }: Props) {
  const t = copy[lang].search;
  const [open, setOpen] = useState<"start" | "end" | null>(trip.end ? null : "start");
  const ref = useRef<HTMLDivElement>(null);
  const fee = money(lang, shop.afterHoursFee);
  const pickup = shop.locations.find((l) => l.id === trip.pickupId);
  const ret = shop.locations.find((l) => l.id === trip.returnId);
  const locations = shop.locations.map((l) => ({ value: l.id, label: l.name }));
  const timeOptions = times.map((v) => ({ value: v, label: isAfterHours(shop, v) ? `${v} · ${t.afterHours(fee)}` : v }));
  const days = rentalDays(trip);

  const focusField = (id: string) =>
    requestAnimationFrame(() => (ref.current?.getRootNode() as Document | ShadowRoot | undefined)?.getElementById(id)?.focus());

  return (
    <div className="stack-12" ref={ref}>
      <section className="card stack-16">
        <Select
          id="rb-pickup"
          label={t.pickup}
          value={trip.pickupId}
          onValue={(v) => onTrip({ pickupId: v, ...(trip.oneWay ? {} : { returnId: v }) })}
          options={locations}
          icon={<MapPin size={20} />}
          hint={pickup?.detail}
        />
        <Switch
          label={t.differentReturn}
          checked={trip.oneWay}
          onChange={(on) =>
            onTrip({
              oneWay: on,
              returnId: on ? (shop.locations.find((l) => l.id !== trip.pickupId)?.id ?? trip.pickupId) : trip.pickupId,
            })
          }
        />
        {trip.oneWay && (
          <Select
            id="rb-return"
            label={t.returnLocation}
            value={trip.returnId}
            onValue={(v) => onTrip({ returnId: v })}
            options={locations.filter((l) => l.value !== trip.pickupId)}
            icon={<MapPin size={20} />}
            hint={`${ret?.detail ?? ""} · ${t.oneWayFee(money(lang, shop.oneWayFee))}`}
          />
        )}
      </section>

      <section className="card stack-16">
        <div className="dates">
          {(["start", "end"] as const).map((which) => {
            const value = which === "start" ? trip.start : trip.end;
            const id = `rb-date-${which}`;
            const name = which === "start" ? t.pickupDate : t.returnDate;
            return (
              <div className="date-pair" key={which}>
                <span className="label" id={`${id}-label`}>
                  {name}
                </span>
                <button
                  type="button"
                  id={id}
                  className="input date-btn"
                  aria-labelledby={`${id}-label ${id}`}
                  aria-expanded={open === which}
                  aria-controls="rb-calendar"
                  data-active={open === which || undefined}
                  data-empty={!value || undefined}
                  onClick={() => setOpen(open === which ? null : which)}
                >
                  <CalendarIcon size={20} aria-hidden="true" />
                  <span className="num">{value ? shortDate(lang, value) : t.selectDate}</span>
                </button>
                <div className="select select--time" data-icon>
                  <span className="select-icon">
                    <Clock size={20} />
                  </span>
                  <select
                    aria-label={`${name}, ${t.time}`}
                    value={which === "start" ? trip.pickupTime : trip.returnTime}
                    onChange={(e) => onTrip(which === "start" ? { pickupTime: e.target.value } : { returnTime: e.target.value })}
                  >
                    {timeOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>

        {open && (
          <div
            id="rb-calendar"
            className="cal-wrap"
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                const was = open;
                setOpen(null);
                focusField(`rb-date-${was}`);
              }
            }}
          >
            <Calendar
              lang={lang}
              today={today}
              months={wide ? 2 : 1}
              editing={open}
              start={trip.start}
              end={trip.end}
              onPick={(start, end) => {
                onTrip({ start, end });
                if (end) {
                  setOpen(null);
                  focusField("rb-date-end");
                } else setOpen("end");
              }}
            />
          </div>
        )}

        <p className="hint">
          {trip.end && <span className="pill num">{t.days(days)}</span>} {t.officeHours(shop.opens, shop.closes, fee)}
        </p>
      </section>

      <section className="card">
        <Select
          id="rb-age"
          label={t.age}
          value={trip.age}
          onValue={(v) => onTrip({ age: v as AgeBand })}
          icon={<User size={20} />}
          hint={trip.age === "young" ? t.youngHint(money(lang, shop.youngFee), money(lang, shop.youngCap)) : undefined}
          options={[
            { value: "young", label: t.ageYoung(shop.minAge, shop.youngUntil) },
            { value: "standard", label: t.ageStandard(shop.youngUntil + 1) },
            { value: "senior", label: t.ageSenior },
          ]}
        />
      </section>
    </div>
  );
}

/** The search, collapsed: where and when, with a way back to change it. */
export function SearchBar({ lang, trip, onChange }: { lang: Lang; trip: Trip; onChange: () => void }) {
  const t = copy[lang];
  const pickup = shop.locations.find((l) => l.id === trip.pickupId);
  const ret = shop.locations.find((l) => l.id === trip.returnId);
  return (
    <button type="button" className="searchbar" onClick={onChange} aria-label={t.bar.changeLabel}>
      <span className="searchbar-text">
        <span className="searchbar-place">
          {pickup?.name}
          {trip.oneWay && ret ? ` → ${ret.name}` : ""}
        </span>
        <span className="searchbar-dates num">
          {shortDate(lang, trip.start)}, {trip.pickupTime} – {trip.end ? shortDate(lang, trip.end) : "…"}, {trip.returnTime}
        </span>
      </span>
      <span className="link">{t.bar.change}</span>
    </button>
  );
}
