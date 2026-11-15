/**
 * Megtérülés-kalkulátor — React-sziget (client:load).
 * Minden UI-szöveg az l10n rétegből (calc.* kulcsok), AGENTS.md — az Astro-oldal
 * adja át propként, így a teljes hu.arb nem kerül a böngészőbe.
 * A becslés a tapasztalati 5–15% közötti fogyasztáscsökkentésen alapul.
 */
import { useMemo, useState } from 'react';

/** A kalkulátor szövegei (calc.* l10n-kulcsok, a hívó oldal tölti ki t()-vel). */
export interface CalcStrings {
  consumption_label: string;
  km_label: string;
  fuel_label: string;
  result_label: string;
  result_none: string;
  low_tag: string;
  high_tag: string;
  note: string;
  cta: string;
  unit_consumption: string;
  unit_km: string;
  unit_fuel: string;
  currency: string;
}

interface NumberFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  suffix: string;
  min: number;
  max: number;
  step: number;
}

function NumberField({ id, label, value, onChange, suffix, min, max, step }: NumberFieldProps) {
  return (
    <div className="calc__field">
      <label htmlFor={id}>{label}</label>
      <div className="calc__input-wrap">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className="calc__suffix mono" aria-hidden="true">
          {suffix}
        </span>
      </div>
    </div>
  );
}

const huNumber = new Intl.NumberFormat('hu-HU', { maximumFractionDigits: 0 });

export default function SavingsCalc({ s }: { s: CalcStrings }) {
  const [consumption, setConsumption] = useState('7');
  const [km, setKm] = useState('15000');
  const [fuel, setFuel] = useState('650');

  const result = useMemo(() => {
    const c = Number(consumption.replace(',', '.'));
    const k = Number(km.replace(',', '.'));
    const f = Number(fuel.replace(',', '.'));
    if (!Number.isFinite(c) || !Number.isFinite(k) || !Number.isFinite(f)) return null;
    if (c <= 0 || k <= 0 || f <= 0) return null;
    const annualCost = (k / 100) * c * f;
    return { low: annualCost * 0.05, high: annualCost * 0.15 };
  }, [consumption, km, fuel]);

  return (
    <div className="calc">
      <div className="calc__fields">
        <NumberField
          id="calc-consumption"
          label={s.consumption_label}
          value={consumption}
          onChange={setConsumption}
          suffix={s.unit_consumption}
          min={1}
          max={40}
          step={0.1}
        />
        <NumberField
          id="calc-km"
          label={s.km_label}
          value={km}
          onChange={setKm}
          suffix={s.unit_km}
          min={0}
          max={200000}
          step={1000}
        />
        <NumberField
          id="calc-fuel"
          label={s.fuel_label}
          value={fuel}
          onChange={setFuel}
          suffix={s.unit_fuel}
          min={1}
          max={5000}
          step={10}
        />
      </div>

      <div className="calc__result" role="status" aria-live="polite">
        <p className="calc__result-label">{s.result_label}</p>
        {result === null ? (
          <p className="calc__result-none">{s.result_none}</p>
        ) : (
          <p className="calc__result-value mono">
            <span className="calc__range">
              {huNumber.format(Math.round(result.low))} – {huNumber.format(Math.round(result.high))} {s.currency}
            </span>
          </p>
        )}
        <p className="calc__tags mono">
          <span className="calc__tag">{s.low_tag}</span>
          <span className="calc__tag">{s.high_tag}</span>
        </p>
      </div>

      <p className="calc__note">{s.note}</p>
      <a className="btn btn--primary" href="/kapcsolat">
        {s.cta}
      </a>
    </div>
  );
}
