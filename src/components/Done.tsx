import { CalendarPlus, CheckCircle, MapPin, ChatCircle, Phone } from "@phosphor-icons/react";
import { shop, type PaymentMode } from "../data";
import { copy, money, shortDate, type Lang } from "../i18n";
import type { Quote, Trip } from "../pricing";
import type { Driver } from "./CheckoutStep";
import { CarImage } from "./ui";

interface Props {
  lang: Lang;
  trip: Trip;
  q: Quote;
  mode: PaymentMode;
  driver: Driver;
  reference: string;
  onAnother: () => void;
}

/** A real .ics file, so "Add to calendar" works in the prototype. */
function icsHref(trip: Trip, title: string, place: string) {
  const stamp = (d: string, t: string) => `${d.replaceAll("-", "")}T${t.replace(":", "")}00`;
  const body = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//rental-booking//EN", "BEGIN:VEVENT",
    `UID:${Date.now()}@rental-booking`, `DTSTART:${stamp(trip.start, trip.pickupTime)}`, `DTEND:${stamp(trip.start, trip.pickupTime)}`,
    `SUMMARY:${title}`, `LOCATION:${place}`, "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(body)}`;
}

export function Done({ lang, trip, q, mode, driver, reference, onAnother }: Props) {
  const t = copy[lang];
  const d = t.done;
  const pickup = shop.locations.find((l) => l.id === trip.pickupId);
  const name = driver.first.trim() || "Alex";
  const request = mode === "request";

  return (
    <div className="stack-12">
      <section className="card done-head stack-12">
        <CheckCircle size={40} aria-hidden="true" />
        <h2 className="title" tabIndex={-1} data-autofocus>
          {request ? d.requestTitle(name) : d.title(name)}
        </h2>
        <p className="muted">{request ? d.requestSent(driver.email || "you@example.com") : d.sent(driver.email || "you@example.com")}</p>
        <p className="done-ref">
          <span className="body-sm muted">{d.ref}</span>
          <span className="heading num">{reference}</span>
        </p>
      </section>

      {q.car && (
        <section className="card done-car">
          <span className="done-car-img">
            <CarImage car={q.car} />
          </span>
          <span className="stack-4">
            <span className="subheading">{q.car.name}</span>
            <span className="body-sm muted">
              {sel(q)} · {t.search.days(q.days)}
            </span>
            <span className="body-sm num done-pay">
              {mode === "deposit" && (
                <>
                  <span>{d.paid(money(lang, q.dueNow))} ·</span> <span>{d.atPickup(money(lang, q.dueLater))}</span>
                </>
              )}
              {mode === "prepay" && d.paid(money(lang, q.total))}
              {mode === "request" && `${t.price.total} ${money(lang, q.total)}`}
            </span>
          </span>
        </section>
      )}

      <section className="card stack-12">
        <h3 className="label">{d.where}</h3>
        <p className="with-icon">
          <MapPin size={20} aria-hidden="true" />
          <span>
            <span className="subheading">{pickup?.name}</span>
            <br />
            <span className="body-sm muted num">
              {shortDate(lang, trip.start)}, {trip.pickupTime} · {pickup?.detail}
            </span>
          </span>
        </p>
        <a className="btn btn--secondary" href={icsHref(trip, `${shop.name}: ${q.car?.name ?? ""}`, pickup?.name ?? "")} download="pick-up.ics">
          <CalendarPlus size={20} aria-hidden="true" />
          {d.calendar}
        </a>
      </section>

      <section className="card stack-12">
        <h3 className="label">{d.bring}</h3>
        <ul role="list" className="stack-8">
          {d.bringItems.map((item) => (
            <li key={item} className="with-icon">
              <CheckCircle size={20} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="card stack-12">
        <h3 className="label">{d.help}</h3>
        <div className="grid-2 grid-2--always">
          <a className="btn btn--secondary" href={`https://wa.me/${shop.whatsapp}`} target="_blank" rel="noreferrer">
            <ChatCircle size={20} aria-hidden="true" />
            {t.whatsapp}
          </a>
          <a className="btn btn--secondary" href={`tel:${shop.phone.replace(/\s/g, "")}`}>
            <Phone size={20} aria-hidden="true" />
            {t.call}
          </a>
        </div>
      </section>

      <button type="button" className="link done-another" onClick={onAnother}>
        {d.another}
      </button>
    </div>
  );

  function sel(qq: Quote) {
    return qq.cover ? t.sheet.full : t.sheet.basic;
  }
}
