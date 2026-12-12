import { useState } from "react";
import { CaretDown, ShieldCheck, Shield } from "@phosphor-icons/react";
import { shop, type Cover, type ExtraId } from "../data";
import { copy, money, type Lang } from "../i18n";
import type { Selection } from "../pricing";
import { Stepper } from "./ui";

interface Props {
  lang: Lang;
  sel: Selection;
  onExtra: (id: ExtraId, qty: number) => void;
  onChangeCover: () => void;
}

export function ExtrasStep({ lang, sel, onExtra, onChangeCover }: Props) {
  const t = copy[lang];
  const e = t.extras;
  const seats = shop.extras.filter((x) => x.group === "seats");
  const driver = shop.extras.find((x) => x.id === "driver")!;
  const seatCount = seats.reduce((n, x) => n + (sel.extras[x.id] ?? 0), 0);
  const [open, setOpen] = useState(seatCount > 0);
  const m = (n: number) => money(lang, n);

  const row = (id: ExtraId, priceLine?: string) => {
    const x = shop.extras.find((y) => y.id === id)!;
    const item = e.items[id];
    const qty = sel.extras[id] ?? 0;
    const limit = Math.min(x.max, x.stock ?? x.max);
    const soldOut = limit === 0;
    return (
      <div className="extra" data-disabled={soldOut || undefined} key={id}>
        <div className="extra-copy">
          <p className="subheading">{item.name}</p>
          <p className="body-sm muted">
            {item.desc}
            {!soldOut && x.stock !== undefined && x.stock <= 2 && ` · ${e.lowStock(x.stock)}`}
          </p>
          {priceLine && <p className="body-sm num">{priceLine}</p>}
        </div>
        {soldOut ? (
          <p className="body-sm muted extra-sold">{e.soldOut}</p>
        ) : (
          <div className="extra-buy">
            <Stepper
              name={item.name}
              value={qty}
              max={limit}
              addLabel={e.add(item.name)}
              removeLabel={e.remove(item.name)}
              onValue={(n) => onExtra(id, n)}
            />
            {qty >= limit && <span className="body-sm muted">{e.upTo(limit)}</span>}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="stack-12">
      <p className="muted">{e.intro}</p>

      <section className="card cover-row" aria-label={e.cover}>
        {sel.cover === "full" ? <ShieldCheck size={24} aria-hidden="true" /> : <Shield size={24} aria-hidden="true" />}
        <span className="cover-row-text">
          <span className="body-sm muted">{e.cover}</span>
          <span className="subheading">{sel.cover === "full" ? t.sheet.full : t.sheet.basic}</span>
        </span>
        <button type="button" className="link" onClick={onChangeCover}>
          {e.changeCover}
        </button>
      </section>

      <section className="card stack-12">
        <div className="extra extra--group">
          <div className="extra-copy">
            <p className="subheading">{e.seats}</p>
            <p className="body-sm muted">{e.seatsDesc}</p>
            <p className="body-sm num">{e.price(m(seats[0]!.price), m(seats[0]!.cap))}</p>
          </div>
        </div>
        <button type="button" className="disclosure" aria-expanded={open} aria-controls="rb-seats" onClick={() => setOpen(!open)}>
          <span>{seatCount > 0 ? e.seatsCount(seatCount) : open ? e.hideSizes : e.showSizes}</span>
          <CaretDown size={20} aria-hidden="true" />
        </button>
        <div id="rb-seats" className="seat-list" hidden={!open}>
          {seats.map((x) => row(x.id))}
        </div>
      </section>

      <section className="card">{row("driver", e.driverPrice(m(driver.price), m(driver.cap)))}</section>
    </div>
  );
}

export type { Cover };
