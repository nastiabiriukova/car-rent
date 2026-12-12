import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Check } from "@phosphor-icons/react";
import { shop, type Car, type Cover, type ExtraId, type PaymentMode } from "./data";
import { copy, money, type Lang } from "./i18n";
import { addDays, quote, toISO, type Selection, type Trip } from "./pricing";
import { CarList, CarSheet } from "./components/Cars";
import { CheckoutStep, type Driver } from "./components/CheckoutStep";
import { Done } from "./components/Done";
import { ExtrasStep } from "./components/Extras";
import { ActionBar, PriceSheet, Summary } from "./components/Price";
import { SearchBar, SearchForm } from "./components/Search";
import { WarningCircle } from "@phosphor-icons/react";

type View = "search" | "car" | "extras" | "checkout" | "done";
const stepIndex: Partial<Record<View, number>> = { car: 0, extras: 1, checkout: 2 };

interface Props {
  lang: Lang;
  mode: PaymentMode;
  ink: string | null;
}

const today = toISO(new Date());
const initialTrip = (): Trip => ({
  pickupId: shop.locations[0]!.id,
  returnId: shop.locations[0]!.id,
  oneWay: false,
  start: addDays(today, 7),
  end: addDays(today, 11),
  pickupTime: "10:00",
  returnTime: "10:00",
  age: "standard",
});
const initialSel = (): Selection => ({ carId: null, cover: "full", extras: {}, promo: null });
const emptyDriver: Driver = { first: "", last: "", email: "", phone: "", flight: "" };

export function Widget({ lang, mode, ink }: Props) {
  const t = copy[lang];
  const [view, setView] = useState<View>("search");
  const [trip, setTrip] = useState<Trip>(initialTrip);
  const [sel, setSel] = useState<Selection>(initialSel);
  const [driver, setDriver] = useState<Driver>(emptyDriver);
  const [sheetCar, setSheetCar] = useState<Car | null>(null);
  // The Recommended cover is pre-selected (designer decision; see DESIGN.md legal note).
  const [sheetCover, setSheetCover] = useState<Cover>("full");
  const [priceOpen, setPriceOpen] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [needReturn, setNeedReturn] = useState(false);
  const [reference, setReference] = useState("");
  const [wide, setWide] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const q = useMemo(() => quote(shop, trip, sel, mode), [trip, sel, mode]);
  const sheetQ = useMemo(
    () => quote(shop, trip, { ...sel, carId: sheetCar?.id ?? null, cover: sheetCover }, mode),
    [trip, sel, sheetCar, sheetCover, mode],
  );

  // Layout follows the widget's own width, not the window's.
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWide((entry?.contentRect.width ?? 0) >= 640));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // On every view change: bring the widget's top into view and move focus to the new title.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const el = rootRef.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
    el.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true });
  }, [view]);

  const go = (v: View) => {
    setPriceOpen(false);
    setView(v);
  };

  const openCar = (car: Car) => {
    setSheetCover(sel.carId === car.id ? sel.cover : "full");
    setSheetCar(car);
  };

  const chooseCar = () => {
    if (!sheetCar) return;
    // Seats and drivers carry over; a new car keeps the renter's extras.
    setSel((s) => ({ ...s, carId: sheetCar.id, cover: sheetCover }));
    setSheetCar(null);
    if (view !== "extras") go("extras");
  };

  const submit = () => {
    setProcessing(true);
    window.setTimeout(() => {
      setProcessing(false);
      setReference(`SOL-${Math.floor(1000 + Math.random() * 9000)}`);
      go("done");
      rootRef.current?.dispatchEvent(new CustomEvent("rb:booked", { bubbles: true, composed: true }));
    }, 1400);
  };

  const restart = () => {
    setTrip(initialTrip());
    setSel(initialSel());
    setDriver(emptyDriver);
    go("search");
  };

  const back: Partial<Record<View, View>> = { car: "search", extras: "car", checkout: "extras" };
  const titles: Record<View, string> = {
    search: t.search.title,
    car: t.car.title,
    extras: t.extras.title,
    checkout: t.checkout.title,
    done: "",
  };
  const step = stepIndex[view];
  const payLabel =
    mode === "request" ? t.checkout.sendRequest : mode === "deposit" ? t.checkout.payNow(money(lang, q.dueNow)) : t.checkout.pay(money(lang, q.total));

  const showSummary = view === "extras" || view === "checkout" || (view === "car" && Boolean(sel.carId));
  const backTo = back[view];
  const onBack = backTo ? () => go(backTo) : undefined;

  return (
    <div className="rb" ref={rootRef} lang={lang} style={ink ? ({ "--rb-ink": ink } as React.CSSProperties) : undefined}>
      {step !== undefined && (
        <nav aria-label={t.stepsLabel} className="steps">
          <ol>
            {t.steps.map((name, i) => {
              const target = (["car", "extras", "checkout"] as const)[i]!;
              const state = i < step ? "done" : i === step ? "current" : "next";
              return (
                <li key={name} data-state={state}>
                  {state === "done" ? (
                    <button type="button" onClick={() => go(target)} aria-label={t.stepDone(name)}>
                      <span className="steps-dot">
                        <Check size={14} aria-hidden="true" />
                      </span>
                      <span className="steps-name">{name}</span>
                    </button>
                  ) : (
                    <span aria-current={state === "current" ? "step" : undefined}>
                      <span className="steps-dot num">{i + 1}</span>
                      <span className="steps-name">{name}</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      <div className="rb-view" key={view}>
        {view !== "done" && (
          <header className="rb-head">
            <h1 className="title" tabIndex={-1} data-autofocus>
              {titles[view]}
            </h1>
          </header>
        )}

        <div className="rb-layout" data-summary={showSummary || undefined}>
          <main className="rb-main">
            {view !== "search" && view !== "done" && (
              <div className="rb-trip">
                <SearchBar lang={lang} trip={trip} onChange={() => go("search")} />
              </div>
            )}
            {view === "search" && <SearchForm lang={lang} trip={trip} today={today} wide={wide} onTrip={(p) => { setNeedReturn(false); setTrip((tr) => ({ ...tr, ...p })); }} />}
            {view === "car" && <CarList lang={lang} trip={trip} chosenId={sel.carId} onOpen={openCar} />}
            {view === "extras" && (
              <ExtrasStep
                lang={lang}
                sel={sel}
                onExtra={(id: ExtraId, qty) => setSel((s) => ({ ...s, extras: { ...s.extras, [id]: qty } }))}
                onChangeCover={() => {
                  const car = shop.cars.find((c) => c.id === sel.carId);
                  if (car) openCar(car);
                }}
              />
            )}
            {view === "checkout" && (
              <CheckoutStep lang={lang} trip={trip} q={q} mode={mode} driver={driver} onDriver={setDriver} onSubmit={submit} />
            )}
            {view === "done" && (
              <Done lang={lang} trip={trip} q={q} mode={mode} driver={driver} reference={reference} onAnother={restart} />
            )}
          </main>
          {showSummary && <Summary lang={lang} trip={trip} q={q} sel={sel} mode={mode} onEdit={() => go("search")} />}
        </div>

        {view === "search" && (
          <>
            {needReturn && (
              <p className="error actionbar-error" role="alert">
                <WarningCircle size={16} aria-hidden="true" />
                {t.search.needReturn}
              </p>
            )}
            <ActionBar lang={lang} total={null}>
              <button type="button" className="btn btn--primary btn--grow" onClick={() => (trip.end ? go("car") : setNeedReturn(true))}>
                {t.search.submit}
              </button>
            </ActionBar>
          </>
        )}
        {view === "car" && (
          <ActionBar lang={lang} total={sel.carId ? q.total : null} onDetails={() => setPriceOpen(true)} onBack={onBack} sticky={Boolean(sel.carId)}>
            {sel.carId && (
              <button type="button" className="btn btn--primary btn--grow" onClick={() => go("extras")}>
                {t.extras.next}
              </button>
            )}
          </ActionBar>
        )}
        {view === "extras" && (
          <ActionBar lang={lang} total={q.total} onDetails={() => setPriceOpen(true)} onBack={onBack}>
            <button type="button" className="btn btn--primary btn--grow" onClick={() => go("checkout")}>
              {t.extras.next}
            </button>
          </ActionBar>
        )}
        {view === "checkout" && (
          <ActionBar lang={lang} total={q.total} onDetails={() => setPriceOpen(true)} onBack={onBack}>
            <button type="submit" form="rb-checkout" className="btn btn--primary btn--grow" data-loading={processing || undefined} disabled={processing}>
              {processing ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  {t.checkout.processing}
                </>
              ) : (
                payLabel
              )}
            </button>
          </ActionBar>
        )}
      </div>

      <CarSheet
        lang={lang}
        car={sheetCar}
        trip={trip}
        cover={sheetCover}
        onCover={setSheetCover}
        total={sheetQ.total}
        days={sheetQ.days}
        onClose={() => setSheetCar(null)}
        onChoose={chooseCar}
      />
      <PriceSheet
        open={priceOpen}
        onClose={() => setPriceOpen(false)}
        lang={lang}
        q={q}
        sel={sel}
        mode={mode}
        onPromo={(code) => setSel((s) => ({ ...s, promo: code }))}
      />
    </div>
  );
}
