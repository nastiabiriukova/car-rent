import { useState, type ReactNode } from "react";
import { CheckCircle, Tag, X } from "@phosphor-icons/react";
import { shop, type PaymentMode } from "../data";
import { copy, money, shortDate, type Lang } from "../i18n";
import type { Quote, Selection, Trip } from "../pricing";
import { CarImage, FieldError, Sheet } from "./ui";

interface LinesProps {
  lang: Lang;
  q: Quote;
  sel: Selection;
  mode: PaymentMode;
}

export function PriceLines({ lang, q, sel, mode }: LinesProps) {
  const t = copy[lang];
  const p = t.price;
  const m = (n: number) => money(lang, n);
  const lines: [string, number][] = [
    [p.car(t.search.days(q.days), m(q.carDaily)), q.carGross],
    ...(q.weekly ? [[p.weekly, -q.weekly] as [string, number]] : []),
    [sel.cover === "full" ? p.cover : p.coverBasic, q.cover],
    ...q.extras.map((e) => [`${e.qty} × ${t.extras.items[e.id].name}${e.capped ? ` (${p.capped})` : ""}`, e.amount] as [string, number]),
    ...(q.oneWay ? [[p.oneWay, q.oneWay] as [string, number]] : []),
    ...(q.afterHours ? [[p.afterHours, q.afterHours] as [string, number]] : []),
    ...(q.young ? [[p.young, q.young] as [string, number]] : []),
    ...(q.promo && sel.promo ? [[p.promo(sel.promo), -q.promo] as [string, number]] : []),
  ];
  return (
    <div className="stack-16">
      <dl className="lines">
        {lines.map(([label, amount]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd className="num">{amount === 0 ? t.sheet.included2 : amount < 0 ? `−${m(-amount)}` : m(amount)}</dd>
          </div>
        ))}
      </dl>
      <dl className="lines lines--total">
        <div>
          <dt>
            <span className="subheading">{p.total}</span> <span className="body-sm muted">{p.taxes}</span>
          </dt>
          <dd className="price-display num">{m(q.total)}</dd>
        </div>
        {mode === "deposit" && (
          <>
            <div>
              <dt>{p.dueNow}</dt>
              <dd className="num">{m(q.dueNow)}</dd>
            </div>
            <div>
              <dt>{p.dueLater}</dt>
              <dd className="num">{m(q.dueLater)}</dd>
            </div>
          </>
        )}
      </dl>
      {mode === "request" && <p className="body-sm muted">{p.requestNote}</p>}
      <p className="with-icon body-sm">
        <CheckCircle size={20} aria-hidden="true" />
        {t.sheet.cancel(shop.freeCancelHours)}
      </p>
    </div>
  );
}

export function PromoField({ lang, promo, onPromo }: { lang: Lang; promo: string | null; onPromo: (c: string | null) => void }) {
  const t = copy[lang].price;
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [bad, setBad] = useState(false);

  if (promo)
    return (
      <div className="promo-applied">
        <Tag size={20} aria-hidden="true" />
        <span className="num">{promo}</span>
        <button type="button" className="icon-btn icon-btn--sm" aria-label={t.promoRemove(promo)} onClick={() => onPromo(null)}>
          <X size={20} />
        </button>
      </div>
    );

  if (!open)
    return (
      <button type="button" className="link" onClick={() => setOpen(true)}>
        {t.promoAdd}
      </button>
    );

  const apply = () => {
    const code = value.trim().toUpperCase();
    if (code && code in shop.promoCodes) {
      onPromo(code);
      setOpen(false);
      setBad(false);
    } else setBad(true);
  };

  return (
    <div className="field">
      <label htmlFor="rb-promo" className="label">
        {t.promoLabel}
      </label>
      <div className="promo-row">
        <input
          id="rb-promo"
          className="input"
          autoFocus
          autoComplete="off"
          autoCapitalize="characters"
          placeholder={t.sample}
          value={value}
          aria-invalid={bad || undefined}
          aria-describedby={bad ? "rb-promo-err" : undefined}
          onChange={(e) => {
            setValue(e.target.value);
            setBad(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              apply();
            }
          }}
        />
        <button type="button" className="btn btn--secondary" onClick={apply}>
          {t.promoApply}
        </button>
      </div>
      {bad && <FieldError id="rb-promo-err">{t.promoBad}</FieldError>}
    </div>
  );
}

interface SummaryProps extends LinesProps {
  trip: Trip;
  onEdit: () => void;
}

/** Wide widgets only (960px+): the booking so far, beside the step. */
export function Summary({ lang, trip, q, sel, mode, onEdit }: SummaryProps) {
  const t = copy[lang];
  const at = (id: string) => shop.locations.find((l) => l.id === id)?.name ?? "";
  return (
    <aside className="summary" aria-labelledby="rb-summary">
      <div className="summary-head">
        <h2 id="rb-summary" className="subheading">
          {t.price.summary}
        </h2>
        <button type="button" className="link" onClick={onEdit} aria-label={t.bar.changeLabel}>
          {t.bar.change}
        </button>
      </div>
      {q.car && (
        <div className="summary-car">
          <span className="summary-img">
            <CarImage car={q.car} />
          </span>
          <span className="stack-4">
            <span className="subheading">{q.car.name}</span>
            <span className="body-sm muted">{sel.cover === "full" ? t.sheet.full : t.sheet.basic}</span>
          </span>
        </div>
      )}
      <ol className="route" role="list">
        <li>
          <span className="body-sm muted">{t.price.from}</span>
          <span className="body-sm">{at(trip.pickupId)}</span>
          <span className="body-sm muted num">
            {shortDate(lang, trip.start)}, {trip.pickupTime}
          </span>
        </li>
        <li>
          <span className="body-sm muted">{t.price.to}</span>
          <span className="body-sm">{at(trip.oneWay ? trip.returnId : trip.pickupId)}</span>
          <span className="body-sm muted num">
            {trip.end ? shortDate(lang, trip.end) : "…"}, {trip.returnTime}
          </span>
        </li>
      </ol>
      {q.car && <PriceLines lang={lang} q={q} sel={sel} mode={mode} />}
    </aside>
  );
}

interface BarProps {
  lang: Lang;
  total: number | null;
  onDetails?: (() => void) | undefined;
  onBack?: (() => void) | undefined;
  /** Off when the bar holds only Back: it then sits at the end of the step instead of floating over content. */
  sticky?: boolean;
  children?: ReactNode;
}

/** Sticky to the bottom of the viewport: the total, a way into the breakdown, Back, and the one primary action. */
export function ActionBar({ lang, total, onDetails, onBack, sticky = true, children }: BarProps) {
  const t = copy[lang].price;
  return (
    <div className="actionbar" data-has-total={total !== null || undefined} data-static={!sticky || undefined}>
      {total !== null && (
        <div className="actionbar-total">
          <span className="actionbar-label">
            <span className="body-sm muted">{t.total}</span>
            {onDetails && (
              <button type="button" className="link body-sm" onClick={onDetails}>
                {t.details}
              </button>
            )}
          </span>
          <span className="price-display num">{money(lang, total)}</span>
        </div>
      )}
      <div className="actionbar-buttons">
        {onBack && (
          <button type="button" className="btn btn--secondary" onClick={onBack}>
            {copy[lang].back}
          </button>
        )}
        {children}
      </div>
    </div>
  );
}

interface PriceSheetProps extends LinesProps {
  open: boolean;
  onClose: () => void;
  onPromo: (c: string | null) => void;
}

export function PriceSheet({ open, onClose, lang, q, sel, mode, onPromo }: PriceSheetProps) {
  const t = copy[lang];
  return (
    <Sheet open={open} onClose={onClose} label={t.price.title} closeLabel={t.sheet.close} className="sheet--price">
      <div className="stack-24">
        <h2 className="heading">{t.price.title}</h2>
        {q.car && (
          <p className="subheading">
            {q.car.name} <span className="muted body-sm">{t.car.orSimilar}</span>
          </p>
        )}
        <PriceLines lang={lang} q={q} sel={sel} mode={mode} />
        <PromoField lang={lang} promo={sel.promo} onPromo={onPromo} />
      </div>
    </Sheet>
  );
}
