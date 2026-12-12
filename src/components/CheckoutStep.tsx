import { useRef, useState } from "react";
import { Info, Lock } from "@phosphor-icons/react";
import { shop, type PaymentMode } from "../data";
import { copy, money, type Lang } from "../i18n";
import type { Quote, Trip } from "../pricing";
import { Field, FieldError } from "./ui";

export interface Driver {
  first: string;
  last: string;
  email: string;
  phone: string;
  flight: string;
}

interface Props {
  lang: Lang;
  trip: Trip;
  q: Quote;
  mode: PaymentMode;
  driver: Driver;
  onDriver: (d: Driver) => void;
  onSubmit: () => void;
}

type Key = "first" | "last" | "email" | "phone" | "terms" | "card" | "expiry" | "cvc";
const digits = (s: string) => s.replace(/\D/g, "");

/** A <form> the action bar submits through form="rb-checkout". Errors show after the first submit, then update live. */
export function CheckoutStep({ lang, trip, q, mode, driver, onDriver, onSubmit }: Props) {
  const t = copy[lang].checkout;
  const formRef = useRef<HTMLFormElement>(null);
  const [terms, setTerms] = useState(false);
  const [card, setCard] = useState({ number: "", expiry: "", cvc: "" });
  const [submitted, setSubmitted] = useState(false);
  const pickup = shop.locations.find((l) => l.id === trip.pickupId);
  const takesCard = mode !== "request";

  const validate = () => {
    const e: Partial<Record<Key, string>> = {};
    if (!driver.first.trim()) e.first = t.errors.first;
    if (!driver.last.trim()) e.last = t.errors.last;
    if (!/^\S+@\S+\.\S+$/.test(driver.email.trim())) e.email = t.errors.email;
    if (digits(driver.phone).length < 8 || !driver.phone.trim().startsWith("+")) e.phone = t.errors.phone;
    if (!terms) e.terms = t.errors.terms;
    if (takesCard) {
      if (digits(card.number).length !== 16) e.card = t.errors.card;
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry.trim())) e.expiry = t.errors.expiry;
      if (!/^\d{3,4}$/.test(card.cvc.trim())) e.cvc = t.errors.cvc;
    }
    return e;
  };
  const errors = submitted ? validate() : {};
  const count = Object.keys(errors).length;
  const set = (k: keyof Driver) => (v: string) => onDriver({ ...driver, [k]: v });

  return (
    <form
      id="rb-checkout"
      ref={formRef}
      className="stack-12"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
        const first = Object.keys(validate())[0];
        if (first) {
          formRef.current?.querySelector<HTMLElement>(`[data-key="${first}"]`)?.focus();
          return;
        }
        onSubmit();
      }}
    >
      <p className="sr-only" aria-live="polite">
        {count > 0 ? t.errors.summary(count) : ""}
      </p>

      <fieldset className="card stack-16">
        <legend className="heading card-legend">{t.driver}</legend>
        <div className="grid-2">
          <Field id="rb-first" data-key="first" label={t.first} value={driver.first} onValue={set("first")} autoComplete="given-name" error={errors.first} />
          <Field id="rb-last" data-key="last" label={t.last} value={driver.last} onValue={set("last")} autoComplete="family-name" error={errors.last} />
        </div>
        <Field id="rb-email" data-key="email" type="email" label={t.email} hint={t.emailHint} value={driver.email} onValue={set("email")}
          autoComplete="email" inputMode="email" spellCheck={false} error={errors.email} />
        <Field id="rb-phone" data-key="phone" type="tel" label={t.phone} hint={t.phoneHint} value={driver.phone} onValue={set("phone")}
          autoComplete="tel" inputMode="tel" placeholder="+44 7700 900123" error={errors.phone} />
        {pickup?.airport && (
          <Field id="rb-flight" label={t.flight} optionalLabel={t.optional} hint={t.flightHint} value={driver.flight}
            onValue={(v) => set("flight")(v.toUpperCase())} autoComplete="off" autoCapitalize="characters" placeholder="FR 1234" />
        )}
      </fieldset>

      <fieldset className="card stack-16">
        <legend className="heading card-legend">{t.payment}</legend>
        <p>
          {mode === "prepay" && t.prepay}
          {mode === "deposit" && t.deposit(money(lang, q.dueNow), money(lang, q.dueLater))}
          {mode === "request" && t.request(shop.name)}
        </p>
        {takesCard && (
          <>
            <Field id="rb-card" data-key="card" label={t.card} inputMode="numeric" autoComplete="off" placeholder="1234 1234 1234 1234"
              maxLength={19} value={card.number}
              onValue={(v) => setCard({ ...card, number: digits(v).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ") })} error={errors.card} />
            <div className="grid-2 grid-2--always">
              <Field id="rb-exp" data-key="expiry" label={t.expiry} inputMode="numeric" autoComplete="off" placeholder="MM/YY" maxLength={5}
                value={card.expiry}
                onValue={(v) => {
                  const d = digits(v).slice(0, 4);
                  setCard({ ...card, expiry: d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d });
                }}
                error={errors.expiry} />
              <Field id="rb-cvc" data-key="cvc" label={t.cvc} inputMode="numeric" autoComplete="off" placeholder="123" maxLength={4}
                value={card.cvc} onValue={(v) => setCard({ ...card, cvc: digits(v).slice(0, 4) })} error={errors.cvc} />
            </div>
            <p className="with-icon body-sm muted">
              <Lock size={20} aria-hidden="true" />
              {t.secure(shop.name)}
            </p>
            <p className="notice body-sm">
              <Info size={20} aria-hidden="true" />
              {t.demo}
            </p>
          </>
        )}
      </fieldset>

      <div className="card">
        <label className="check" data-invalid={errors.terms ? true : undefined}>
          <input type="checkbox" data-key="terms" checked={terms} onChange={(e) => setTerms(e.target.checked)}
            aria-invalid={errors.terms ? true : undefined} aria-describedby={errors.terms ? "rb-terms-err" : undefined} />
          <span className="body-sm">{t.terms}</span>
        </label>
        {errors.terms && <FieldError id="rb-terms-err">{errors.terms}</FieldError>}
      </div>
    </form>
  );
}
