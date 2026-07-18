"use client";

import { useMemo, useState } from "react";

type Item = {
  id: string;
  label: string;
  low: number;
  high: number;
};

const ITEMS: Item[] = [
  { id: "deposit", label: "Deposit", low: 900, high: 2000 },
  { id: "first-month", label: "First month's rent", low: 700, high: 1800 },
  { id: "removals", label: "Removals / van hire", low: 100, high: 600 },
  { id: "admin", label: "Admin & ID updates", low: 0, high: 50 },
  { id: "council-tax", label: "Council tax registration", low: 0, high: 0 },
  { id: "utilities", label: "Utility set-up / first bills", low: 80, high: 250 },
  { id: "contingency", label: "General contingency", low: 100, high: 400 },
];

export default function MovingChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>(
    Object.fromEntries(ITEMS.map((i) => [i.id, true]))
  );

  const totals = useMemo(() => {
    const selected = ITEMS.filter((i) => checked[i.id]);
    return {
      low: selected.reduce((sum, i) => sum + i.low, 0),
      high: selected.reduce((sum, i) => sum + i.high, 0),
    };
  }, [checked]);

  return (
    <div>
      <ul className="space-y-3">
        {ITEMS.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-4">
            <label className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={checked[item.id] ?? false}
                onChange={(e) =>
                  setChecked((c) => ({ ...c, [item.id]: e.target.checked }))
                }
                className="h-4 w-4"
              />
              {item.label}
            </label>
            <span className="shrink-0 text-sm text-[color:var(--color-slate-dark)]">
              {item.low === 0 && item.high === 0
                ? "Varies by council"
                : `£${item.low}–£${item.high}`}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-xl bg-[color:var(--color-background)] p-6">
        <p className="text-sm text-[color:var(--color-slate-dark)]">
          Estimated total for checked items
        </p>
        <p className="mt-2 text-2xl font-semibold text-[color:var(--color-primary)]">
          £{totals.low} – £{totals.high}
        </p>
        <p className="mt-2 text-sm text-[color:var(--color-slate-dark)]">
          Typical UK ranges: your actual costs will vary.
        </p>
      </div>
    </div>
  );
}
