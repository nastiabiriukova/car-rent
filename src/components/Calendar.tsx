import { useEffect, useRef, useState } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { copy, type Lang } from "../i18n";
import { addDays, fromISO, toISO } from "../pricing";

interface Props {
  lang: Lang;
  start: string;
  end: string;
  today: string;
  /** Months shown side by side; the parent picks it from the widget width. */
  months: 1 | 2;
  /** Which end of the range the renter opened the calendar for. */
  editing: "start" | "end";
  onPick: (start: string, end: string) => void;
}

const monthStart = (iso: string) => iso.slice(0, 8) + "01";
const shiftMonth = (iso: string, n: number) => {
  const d = fromISO(monthStart(iso));
  d.setMonth(d.getMonth() + n);
  return toISO(d);
};

/** Range picker. Arrow keys move by day/week, Page Up/Down by month (APG date grid). */
export function Calendar({ lang, start, end, today, months, editing, onPick }: Props) {
  const t = copy[lang];
  const [view, setView] = useState(() => monthStart(start || today));
  const [hover, setHover] = useState<string | null>(null);
  const [focusDay, setFocusDay] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  // Picking the return date is the open half of the range.
  const choosingEnd = Boolean(start && (!end || editing === "end"));

  useEffect(() => {
    if (!focusDay) return;
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-day="${focusDay}"]`)?.focus();
  }, [focusDay, view]);

  const pick = (day: string) => {
    if (day < today) return;
    if (choosingEnd && day >= start) onPick(start, day);
    // Moving the pick-up earlier keeps the return date.
    else if (editing === "start" && end && day <= end) onPick(day, end);
    else onPick(day, "");
  };

  const move = (day: string, by: number, unit: "day" | "month") => {
    let next: string;
    if (unit === "day") next = addDays(day, by);
    else {
      // Same day number in the target month, clamped to its length (31 Jan → 28 Feb).
      const d = fromISO(day);
      const target = new Date(d.getFullYear(), d.getMonth() + by, 1);
      const length = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
      target.setDate(Math.min(d.getDate(), length));
      next = toISO(target);
    }
    if (next < today) next = today;
    const last = shiftMonth(view, months - 1);
    if (next < view) setView(monthStart(next));
    else if (monthStart(next) > last) setView(shiftMonth(monthStart(next), -(months - 1)));
    setFocusDay(next);
  };

  const onKey = (e: React.KeyboardEvent<HTMLButtonElement>, day: string) => {
    const map: Record<string, [number, "day" | "month"]> = {
      ArrowLeft: [-1, "day"],
      ArrowRight: [1, "day"],
      ArrowUp: [-7, "day"],
      ArrowDown: [7, "day"],
      PageUp: [-1, "month"],
      PageDown: [1, "month"],
    };
    const m = map[e.key];
    if (!m) return;
    e.preventDefault();
    move(day, m[0], m[1]);
  };

  const rangeEnd = choosingEnd && hover && hover >= start ? hover : end;
  const weekdays = Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(t.locale, { weekday: "narrow" }).format(new Date(2026, 0, 5 + i)),
  );
  const weekdaysLong = Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(t.locale, { weekday: "long" }).format(new Date(2026, 0, 5 + i)),
  );
  // One tab stop for the grid: the focused day, else the start, else the first selectable day shown.
  const firstShown = view < today ? today : view;
  const tabDay = focusDay ?? (start && start >= view ? start : firstShown);

  return (
    <div className="cal" ref={gridRef}>
      <div className="cal-nav">
        <p className="cal-hint" aria-live="polite">
          {choosingEnd ? t.search.chooseReturn : t.search.choosePickup}
        </p>
        <button
          type="button"
          className="icon-btn icon-btn--sm"
          aria-label={t.search.prevMonth}
          disabled={view <= monthStart(today)}
          onClick={() => setView(shiftMonth(view, -1))}
        >
          <CaretLeft size={20} />
        </button>
        <button type="button" className="icon-btn icon-btn--sm" aria-label={t.search.nextMonth} onClick={() => setView(shiftMonth(view, 1))}>
          <CaretRight size={20} />
        </button>
      </div>
      <div className="cal-months" onMouseLeave={() => setHover(null)}>
        {Array.from({ length: months }, (_, i) => {
          const first = shiftMonth(view, i);
          const date = fromISO(first);
          const offset = (date.getDay() + 6) % 7;
          const count = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
          const title = new Intl.DateTimeFormat(t.locale, { month: "long", year: "numeric" }).format(date);
          return (
            <div className="cal-month" key={first}>
              <p className="cal-title" id={`cal-${first}`}>
                {title}
              </p>
              <div role="grid" aria-labelledby={`cal-${first}`} className="cal-grid">
                <div role="row" className="cal-row">
                  {weekdays.map((w, k) => (
                    <span role="columnheader" key={k} className="cal-wd" aria-label={weekdaysLong[k]}>
                      {w}
                    </span>
                  ))}
                </div>
                {Array.from({ length: Math.ceil((offset + count) / 7) }, (_, row) => (
                  <div role="row" className="cal-row" key={row}>
                    {Array.from({ length: 7 }, (_, col) => {
                      const n = row * 7 + col - offset + 1;
                      if (n < 1 || n > count) return <span role="gridcell" key={col} className="cal-empty" />;
                      const day = first.slice(0, 8) + String(n).padStart(2, "0");
                      const past = day < today;
                      const isStart = day === start;
                      const isEnd = day === rangeEnd;
                      const inRange = Boolean(start && rangeEnd && day > start && day < rangeEnd);
                      const label = new Intl.DateTimeFormat(t.locale, { dateStyle: "full" }).format(fromISO(day));
                      return (
                        <span
                          role="gridcell"
                          key={col}
                          className="cal-cell"
                          data-range={inRange || undefined}
                          data-edge={isStart && rangeEnd && rangeEnd !== start ? "start" : isEnd && start !== rangeEnd ? "end" : undefined}
                          data-col={col}
                        >
                          <button
                            type="button"
                            data-day={day}
                            className="cal-day"
                            aria-label={label}
                            aria-selected={isStart || isEnd}
                            aria-current={day === today ? "date" : undefined}
                            data-selected={isStart || isEnd || undefined}
                            data-preview={isEnd && rangeEnd !== end ? true : undefined}
                            disabled={past}
                            tabIndex={day === tabDay ? 0 : -1}
                            onClick={() => pick(day)}
                            onKeyDown={(e) => onKey(e, day)}
                            onMouseEnter={() => setHover(day)}
                            onFocus={() => setFocusDay(day)}
                          >
                            {n}
                          </button>
                        </span>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
