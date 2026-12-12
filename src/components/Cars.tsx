import { useState } from "react";
import { Suitcase, Check, CheckCircle, Snowflake, Users, GearSix } from "@phosphor-icons/react";
import { shop, type Car, type CarCategory, type Cover } from "../data";
import { copy, money, type Lang } from "../i18n";
import { carPrice, type Trip } from "../pricing";
import { CarImage, Sheet } from "./ui";

interface ListProps {
  lang: Lang;
  trip: Trip;
  chosenId: string | null;
  onOpen: (car: Car) => void;
}

export function CarList({ lang, trip, chosenId, onOpen }: ListProps) {
  const t = copy[lang].car;
  const [category, setCategory] = useState<CarCategory | "all">("all");
  const [autoOnly, setAutoOnly] = useState(false);

  const present = new Set(shop.cars.map((c) => c.category));
  const categories = (["all", "small", "compact", "suv", "family"] as const).filter((c) => c === "all" || present.has(c));
  const cars = shop.cars
    .filter((c) => (category === "all" || c.category === category) && (!autoOnly || c.automatic))
    .sort((a, b) => Number(b.available > 0) - Number(a.available > 0) || a.daily - b.daily);
  const free = cars.filter((c) => c.available > 0).length;

  return (
    <div className="stack-16">
      <div className="chips" role="group" aria-label={t.title}>
        {categories.map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
            {t[c]}
          </button>
        ))}
        <button type="button" className="chip" aria-pressed={autoOnly} onClick={() => setAutoOnly(!autoOnly)}>
          {autoOnly && <Check size={16} aria-hidden="true" />}
          {t.automatic}
        </button>
      </div>

      {cars.length === 0 ? (
        <div className="card empty">
          <p className="subheading">{t.noMatch}</p>
          <p className="muted">{t.noMatchHint}</p>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => {
              setCategory("all");
              setAutoOnly(false);
            }}
          >
            {t.showAll}
          </button>
        </div>
      ) : (
        <>
          <p className="muted body-sm" aria-live="polite">
            {t.count(free)}
          </p>
          <ul className="tiles" role="list">
            {cars.map((car) => (
              <li key={car.id}>
                <CarTile lang={lang} car={car} trip={trip} chosen={car.id === chosenId} onOpen={() => onOpen(car)} />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function CarTile({ lang, car, trip, chosen, onOpen }: { lang: Lang; car: Car; trip: Trip; chosen: boolean; onOpen: () => void }) {
  const t = copy[lang].car;
  const p = carPrice(shop, car, trip);
  const soldOut = car.available === 0;
  const body = (
    <>
      <span className="tile-media">
        <CarImage car={car} />
        {chosen && <span className="tag tag--ink tile-tag">{t.selected}</span>}
        {!chosen && !soldOut && car.available <= 2 && <span className="tag tag--outline tile-tag">{t.left(car.available)}</span>}
      </span>
      <span className="tile-body">
        <span className="tile-name">
          <span className="tile-title">{car.name}</span> <span className="muted body-sm">{t.orSimilar}</span>
        </span>
        <span className="tile-specs body-sm muted">
          <span>
            <Users size={16} aria-hidden="true" />
            {t.seats(car.seats)}
          </span>
          <span>
            <Suitcase size={16} aria-hidden="true" />
            {t.bags(car.bags)}
          </span>
          <span>
            <GearSix size={16} aria-hidden="true" />
            {car.automatic ? t.automatic : t.manual}
          </span>
        </span>
      </span>
      {soldOut ? (
        <span className="tile-buy">
          <span className="muted body-sm">{t.soldOut}</span>
        </span>
      ) : (
        <span className="tile-buy">
          <span className="tile-price">
            <span className="price-display num">
              {money(lang, p.perDay)}
              <span className="body-sm muted">{t.perDay}</span>
            </span>
            <span className="body-sm muted num">{t.total(money(lang, p.net))}</span>
          </span>
          <span className="btn btn--secondary tile-cta" aria-hidden="true">
            {t.view}
          </span>
        </span>
      )}
    </>
  );
  if (soldOut)
    return (
      <div className="tile" data-disabled>
        {body}
      </div>
    );
  return (
    <button type="button" className="tile" data-chosen={chosen || undefined} onClick={onOpen} aria-label={t.open(car.name)}>
      {body}
    </button>
  );
}

interface SheetProps {
  lang: Lang;
  car: Car | null;
  trip: Trip;
  cover: Cover;
  onCover: (c: Cover) => void;
  total: number;
  days: number;
  onClose: () => void;
  onChoose: () => void;
}

export function CarSheet({ lang, car, trip, cover, onCover, total, days, onClose, onChoose }: SheetProps) {
  const t = copy[lang];
  const s = t.sheet;
  const pickup = shop.locations.find((l) => l.id === trip.pickupId);
  // Keep the last car on screen while the sheet animates out.
  const [shown, setShown] = useState<Car | null>(car);
  if (car && car !== shown) setShown(car);
  const c = car ?? shown;

  return (
    <Sheet
      open={Boolean(car)}
      onClose={onClose}
      label={c?.name ?? ""}
      closeLabel={s.close}
      className="sheet--car"
      hero={c && (
        <div className="sheet-hero">
          <CarImage car={c} eager />
        </div>
      )}
      footer={
        <div className="foot-row">
          <div className="foot-total">
            <span className="muted body-sm">{s.totalFor(t.search.days(days))}</span>
            <span className="price-display num">{money(lang, total)}</span>
          </div>
          <button type="button" className="btn btn--primary" onClick={onChoose}>
            {s.choose}
          </button>
        </div>
      }
    >
      {c && (
        <div className="stack-24">
          <header className="stack-4">
            <h2 className="title">{c.name}</h2>
            <p className="muted">
              {t.car[c.category]} · {t.car.orSimilar}
            </p>
          </header>

          <ul className="spec-grid" role="list" aria-label={s.specs}>
            <li>
              <Users size={20} aria-hidden="true" />
              {t.car.seats(c.seats)}
            </li>
            <li>
              <Suitcase size={20} aria-hidden="true" />
              {t.car.bags(c.bags)}
            </li>
            <li>
              <GearSix size={20} aria-hidden="true" />
              {c.automatic ? t.car.automatic : t.car.manual}
            </li>
            <li>
              <Snowflake size={20} aria-hidden="true" />
              {t.car.ac}
            </li>
          </ul>

          <section className="included stack-12" aria-labelledby="rb-incl">
            <h3 id="rb-incl" className="label">
              {s.included}
            </h3>
            <ul role="list" className="stack-8">
              {[s.km(c.km), s.fuel, s.cancel(shop.freeCancelHours), s.pickupAt(pickup?.name ?? "")].map((line) => (
                <li key={line} className="with-icon">
                  <CheckCircle size={20} aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </section>

          <fieldset className="stack-12">
            <legend className="heading">{s.cover}</legend>
            {(["full", "basic"] as const).map((k) => {
              const full = k === "full";
              return (
                <label key={k} className="option" data-selected={cover === k || undefined} data-recommended={full || undefined}>
                  {full && <span className="tag tag--ink option-tag">{s.recommended}</span>}
                  <input type="radio" name="rb-cover" className="radio" checked={cover === k} onChange={() => onCover(k)} />
                  <span className="option-main">
                    <span className="option-head">
                      <span className="subheading">{full ? s.full : s.basic}</span>
                      <span className="subheading num">{full ? s.perDay(money(lang, shop.fullCoverPerDay)) : s.included2}</span>
                    </span>
                    <span className="option-why">{full ? s.fullWhy : s.basicWhy(money(lang, shop.excess))}</span>
                    <span className="body-sm muted">{full ? s.fullDesc : s.basicDesc(money(lang, shop.excess))}</span>
                  </span>
                </label>
              );
            })}
          </fieldset>
        </div>
      )}
    </Sheet>
  );
}
