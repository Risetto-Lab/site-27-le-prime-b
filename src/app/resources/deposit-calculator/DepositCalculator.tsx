"use client";

import { useMemo, useState } from "react";

export default function DepositCalculator() {
  const [amount, setAmount] = useState("");
  const [period, setPeriod] = useState<"monthly" | "weekly">("monthly");

  const result = useMemo(() => {
    const value = parseFloat(amount);
    if (!value || value <= 0) return null;

    const weeklyRent = period === "monthly" ? (value * 12) / 52 : value;
    const annualRent = weeklyRent * 52;
    const weeksCap = annualRent < 50000 ? 5 : 6;
    const maxDeposit = weeklyRent * weeksCap;

    return { weeklyRent, annualRent, weeksCap, maxDeposit };
  }, [amount, period]);

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
        <div>
          <label htmlFor="rent" className="text-sm font-medium">
            Rent amount
          </label>
          <input
            id="rent"
            type="number"
            min="0"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="e.g. 1200"
            className="mt-1.5 w-full rounded-lg border border-[color:var(--color-primary)]/20 bg-[color:var(--color-background)] px-4 py-3"
          />
        </div>
        <div>
          <label htmlFor="period" className="text-sm font-medium">
            Frequency
          </label>
          <select
            id="period"
            value={period}
            onChange={(e) => setPeriod(e.target.value as "monthly" | "weekly")}
            className="mt-1.5 w-full rounded-lg border border-[color:var(--color-primary)]/20 bg-[color:var(--color-background)] px-4 py-3"
          >
            <option value="monthly">Monthly</option>
            <option value="weekly">Weekly</option>
          </select>
        </div>
      </div>

      {result && (
        <div className="mt-6 rounded-xl bg-[color:var(--color-background)] p-6">
          <p className="text-sm text-[color:var(--color-slate-dark)]">
            Estimated annual rent: £{result.annualRent.toFixed(0)}
          </p>
          <p className="mt-1 text-sm text-[color:var(--color-slate-dark)]">
            Deposit cap applies: {result.weeksCap} weeks&apos; rent
          </p>
          <p className="mt-3 text-2xl font-semibold text-[color:var(--color-primary)]">
            Max lawful deposit: £{result.maxDeposit.toFixed(2)}
          </p>
        </div>
      )}

      <div className="mt-6 rounded-xl border border-[color:var(--color-primary)]/10 p-5 text-sm text-[color:var(--color-slate-dark)]">
        <p className="font-semibold text-[color:var(--color-primary)]">
          How the cap works
        </p>
        <p className="mt-2">
          Under the Tenant Fees Act 2019 (as amended by the Renters&apos;
          Rights Act 2025), the maximum lawful deposit is 5 weeks&apos; rent
          where the annual rent is under £50,000, or 6 weeks&apos; rent where
          annual rent is £50,000–£100,000.
        </p>
        <p className="mt-3 font-semibold text-[color:var(--color-primary)]">
          A separate, different cap: rent in advance
        </p>
        <p className="mt-2">
          Since 1 May 2026, rent taken in advance has been separately capped
          at one month&apos;s rent. This is a different limit from the
          deposit cap above, and the two shouldn&apos;t be added together or
          confused with one another.
        </p>
      </div>
    </div>
  );
}
