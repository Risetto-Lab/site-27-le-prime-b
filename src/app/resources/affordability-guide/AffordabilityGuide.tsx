"use client";

import { useMemo, useState } from "react";

export default function AffordabilityGuide() {
  const [income, setIncome] = useState("");

  const range = useMemo(() => {
    const value = parseFloat(income);
    if (!value || value <= 0) return null;
    return { low: value * 0.3, high: value * 0.35 };
  }, [income]);

  return (
    <div>
      <label htmlFor="income" className="text-sm font-medium">
        Monthly take-home pay
      </label>
      <input
        id="income"
        type="number"
        min="0"
        inputMode="decimal"
        value={income}
        onChange={(e) => setIncome(e.target.value)}
        placeholder="e.g. 2400"
        className="mt-1.5 w-full rounded-lg border border-[color:var(--color-primary)]/20 bg-[color:var(--color-background)] px-4 py-3"
      />

      {range && (
        <div className="mt-6 rounded-xl bg-[color:var(--color-background)] p-6">
          <p className="text-sm text-[color:var(--color-slate-dark)]">
            Suggested rent range (30–35% of net income)
          </p>
          <p className="mt-2 text-2xl font-semibold text-[color:var(--color-primary)]">
            £{range.low.toFixed(0)} – £{range.high.toFixed(0)} / month
          </p>
        </div>
      )}

      <p className="mt-6 text-sm font-medium text-[color:var(--color-slate-dark)]">
        General budgeting guideline, not financial advice.
      </p>
    </div>
  );
}
