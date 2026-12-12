import { useEffect, useRef, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { WarningCircle, CaretDown, Minus, Plus, X } from "@phosphor-icons/react";
import type { Car, CarShape } from "../data";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Side-view drawings per body shape. Shops can't upload photos yet, so this is
 * the default image, not a fallback. Body in surface, outline in ink, glass in
 * the selected tint, wheels in ink with light hubs. Front of the car faces right.
 */
const SHAPES: Record<CarShape, { body: string; glass: string[]; wheels: [number, number]; r: number }> = {
  city: {
    body: "M46 88V62c0-9 5-14 13-15l14-2c6-13 15-20 29-20h40c12 0 20 6 26 17l6 6c13 2 20 8 20 18v22Z",
    glass: ["M79 45c5-10 12-14 22-14h17v14Z", "M124 31h17c9 0 15 4 19 11l2 3h-38Z"],
    wheels: [76, 166],
    r: 15,
  },
  hatch: {
    body: "M32 88V62c0-9 3-17 9-23l7-7c3-3 7-4 11-4h65c9 0 15 2 21 7l21 18c26 2 42 8 42 20v15Z",
    glass: ["M46 52l3-11c2-5 6-7 11-7h34v18Z", "M100 34h24c7 0 12 2 17 6l14 12H100Z"],
    wheels: [70, 178],
    r: 15,
  },
  suv: {
    body: "M24 90V48c0-14 6-23 20-24h96c8 0 14 3 18 8l18 18c26 2 40 9 40 21v19Z",
    glass: ["M36 48V36c0-4 3-6 8-6h46v18Z", "M96 30h40c6 0 10 2 14 6l12 12H96Z"],
    wheels: [66, 180],
    r: 17,
  },
  mpv: {
    body: "M16 88V50c0-13 6-21 19-21h116c8 0 14 3 18 8l16 15c24 2 39 9 39 21v15Z",
    glass: ["M28 50V40c0-4 3-6 8-6h38v16Z", "M80 34h40v16H80Z", "M126 34h22c6 0 10 2 13 6l9 10h-44Z"],
    wheels: [58, 184],
    r: 15,
  },
};

export function CarImage({ car, eager }: { car: Car; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (car.image && !failed)
    return (
      <img
        className="car-img"
        src={car.image}
        alt=""
        style={car.focus ? { objectPosition: car.focus } : undefined}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onError={() => setFailed(true)}
      />
    );
  const s = SHAPES[car.shape];
  const ground = 88 + s.r - 1;
  return (
    <svg className="car-img car-img--drawn" viewBox="0 0 240 112" aria-hidden="true">
      <path d={`M8 ${ground}H232`} stroke="var(--border)" strokeWidth="2" strokeLinecap="round" />
      <path d={s.body} fill="var(--surface)" stroke="var(--text)" strokeWidth="2.5" strokeLinejoin="round" />
      {s.glass.map((d) => (
        <path key={d} d={d} fill="var(--selected)" stroke="var(--text)" strokeWidth="2" strokeLinejoin="round" />
      ))}
      {s.wheels.map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={88} r={s.r + 3} fill="var(--sunken)" />
          <circle cx={cx} cy={88} r={s.r} fill="var(--text)" />
          <circle cx={cx} cy={88} r={s.r * 0.42} fill="var(--surface)" />
        </g>
      ))}
    </svg>
  );
}

interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  id: string;
  label: string;
  hint?: string | undefined;
  error?: string | undefined;
  optionalLabel?: string | undefined;
  onValue: (v: string) => void;
}

export function Field({ id, label, hint, error, optionalLabel, onValue, ...input }: FieldProps) {
  const described = [hint && !error && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="field">
      <label htmlFor={id} className="label">
        {label}
        {optionalLabel && <span className="muted"> ({optionalLabel})</span>}
      </label>
      <input
        id={id}
        className="input"
        aria-invalid={error ? true : undefined}
        aria-describedby={described}
        onChange={(e) => onValue(e.target.value)}
        {...input}
      />
      {error ? (
        <FieldError id={`${id}-err`}>{error}</FieldError>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="hint">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="error">
      <WarningCircle size={16} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

interface SelectProps {
  id: string;
  label: string;
  value: string;
  onValue: (v: string) => void;
  options: { value: string; label: string }[];
  icon?: ReactNode;
  hint?: string | undefined;
  hideLabel?: boolean;
}

/** Native select: the platform picker is the best one on phones [native-elements-first]. */
export function Select({ id, label, value, onValue, options, icon, hint, hideLabel }: SelectProps) {
  return (
    <div className="field">
      <label htmlFor={id} className={hideLabel ? "sr-only" : "label"}>
        {label}
      </label>
      <div className="select" data-icon={icon ? true : undefined}>
        {icon && <span className="select-icon">{icon}</span>}
        <select id={id} value={value} onChange={(e) => onValue(e.target.value)} aria-describedby={hint ? `${id}-hint` : undefined}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <CaretDown size={20} className="select-chev" aria-hidden="true" />
      </div>
      {hint && (
        <p id={`${id}-hint`} className="hint">
          {hint}
        </p>
      )}
    </div>
  );
}

/** On/off setting. A native checkbox with role="switch"; the label names the ON state. */
export function Switch({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="switch-row">
      <span>{label}</span>
      <input type="checkbox" role="switch" className="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}

interface StepperProps {
  name: string;
  value: number;
  max: number;
  addLabel: string;
  removeLabel: string;
  onValue: (n: number) => void;
}

export function Stepper({ name, value, max, addLabel, removeLabel, onValue }: StepperProps) {
  return (
    <div className="stepper" role="group" aria-label={name}>
      <button type="button" className="icon-btn icon-btn--outline" aria-label={removeLabel} disabled={value === 0} onClick={() => onValue(value - 1)}>
        <Minus size={20} />
      </button>
      <output className="stepper-n num" aria-live="polite">
        {value}
      </output>
      <button type="button" className="icon-btn icon-btn--outline" aria-label={addLabel} disabled={value >= max} onClick={() => onValue(value + 1)}>
        <Plus size={20} />
      </button>
    </div>
  );
}

interface SheetProps {
  open: boolean;
  onClose: () => void;
  label: string;
  closeLabel: string;
  children: ReactNode;
  footer?: ReactNode;
  /** Media that bleeds to the sheet's top edge, under the close button. */
  hero?: ReactNode;
  className?: string;
}

/**
 * Bottom sheet on phones, centred panel when wide. A native <dialog> opened with
 * showModal(): it escapes the host page's stacking, traps focus and closes on Esc.
 */
export function Sheet({ open, onClose, label, closeLabel, children, footer, hero, className }: SheetProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setClosing(false);
      d.showModal();
      d.querySelector<HTMLElement>(".sheet-scroll")?.scrollTo(0, 0);
      document.documentElement.style.overflow = "hidden";
    } else if (!open && d.open) {
      setClosing(true);
      const t = window.setTimeout(() => {
        d.close();
        setClosing(false);
        document.documentElement.style.overflow = "";
      }, reducedMotion() ? 120 : 180);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  useEffect(() => () => void (document.documentElement.style.overflow = ""), []);

  return (
    <dialog
      ref={ref}
      className={`sheet ${className ?? ""}`}
      data-closing={closing || undefined}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="sheet-frame">
        <button type="button" className="icon-btn sheet-close" aria-label={closeLabel} onClick={onClose}>
          <X size={20} />
        </button>
        <div className="sheet-scroll">
          {hero}
          <div className="sheet-body">{children}</div>
        </div>
        {footer && <div className="sheet-foot">{footer}</div>}
      </div>
    </dialog>
  );
}
