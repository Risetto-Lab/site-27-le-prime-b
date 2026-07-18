"use client";

import { useMemo, useState } from "react";

function useScenario(label: string) {
  const [rent, setRent] = useState("");
  const [bills, setBills] = useState("");
  const [other, setOther] = useState("");

  const total =
    (parseFloat(rent) || 0) + (parseFloat(bills) || 0) + (parseFloat(other) || 0);

  return { label, rent, setRent, bills, setBills, other, setOther, total };
}

function ScenarioFields({
  scenario,
}: {
  scenario: ReturnType<typeof useScenario>;
}) {
  const prefix = scenario.label.replace(/\s+/g, "-").toLowerCase();
  return (
    <div className="rounded-xl bg-[color:var(--color-background)] p-5">
      <h3 className="font-semibold">{scenario.label}</h3>
      <div className="mt-3 space-y-3">
        <div>
          <label htmlFor={`${prefix}-rent`} className="text-xs font-medium">
            Your share of rent
          </label>
          <input
            id={`${prefix}-rent`}
            type="number"
            min="0"
            inputMode="decimal"
            value={scenario.rent}
            onChange={(e) => scenario.setRent(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[color:var(--color-primary)]/20 bg-[color:var(--color-background-alt)] px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label htmlFor={`${prefix}-bills`} className="text-xs font-medium">
            Your share of bills
          </label>
          <input
            id={`${prefix}-bills`}
            type="number"
            min="0"
            inputMode="decimal"
            value={scenario.bills}
            onChange={(e) => scenario.setBills(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[color:var(--color-primary)]/20 bg-[color:var(--color-background-alt)] px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label htmlFor={`${prefix}-other`} className="text-xs font-medium">
            Other monthly costs
          </label>
          <input
            id={`${prefix}-other`}
            type="number"
            min="0"
            inputMode="decimal"
            value={scenario.other}
            onChange={(e) => scenario.setOther(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[color:var(--color-primary)]/20 bg-[color:var(--color-background-alt)] px-3 py-2 text-sm"
          />
        </div>
      </div>
      <p className="mt-4 text-lg font-semibold">
        Total: £{scenario.total.toFixed(2)}
      </p>
    </div>
  );
}

export default function CostComparison() {
  const alone = useScenario("Renting alone");
  const together = useScenario("Renting together");

  const difference = useMemo(
    () => Math.abs(alone.total - together.total),
    [alone.total, together.total]
  );
  const cheaper =
    alone.total === together.total
      ? null
      : alone.total < together.total
        ? "Renting alone"
        : "Renting together";

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <ScenarioFields scenario={alone} />
        <ScenarioFields scenario={together} />
      </div>

      {cheaper && (alone.total > 0 || together.total > 0) && (
        <div className="mt-6 rounded-xl bg-[color:var(--color-background)] p-6">
          <p className="text-sm text-[color:var(--color-slate-dark)]">
            {cheaper} works out cheaper by
          </p>
          <p className="mt-2 text-2xl font-semibold text-[color:var(--color-primary)]">
            £{difference.toFixed(2)} / month
          </p>
        </div>
      )}
    </div>
  );
}
