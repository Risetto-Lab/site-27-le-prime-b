"use client";

import { useMemo, useState } from "react";

type Person = { id: number; name: string; weight: string };

export default function BillsSplitter() {
  const [total, setTotal] = useState("");
  const [custom, setCustom] = useState(false);
  const [people, setPeople] = useState<Person[]>([
    { id: 1, name: "Person 1", weight: "1" },
    { id: 2, name: "Person 2", weight: "1" },
  ]);

  const totalValue = parseFloat(total) || 0;

  const shares = useMemo(() => {
    const weights = people.map((p) => (custom ? parseFloat(p.weight) || 0 : 1));
    const weightSum = weights.reduce((a, b) => a + b, 0);
    if (weightSum <= 0) return people.map(() => 0);
    return weights.map((w) => (totalValue * w) / weightSum);
  }, [people, custom, totalValue]);

  function addPerson() {
    setPeople((p) => [...p, { id: Date.now(), name: `Person ${p.length + 1}`, weight: "1" }]);
  }

  function removePerson(id: number) {
    setPeople((p) => (p.length > 1 ? p.filter((x) => x.id !== id) : p));
  }

  function updateName(id: number, name: string) {
    setPeople((p) => p.map((x) => (x.id === id ? { ...x, name } : x)));
  }

  function updateWeight(id: number, weight: string) {
    setPeople((p) => p.map((x) => (x.id === id ? { ...x, weight } : x)));
  }

  return (
    <div>
      <label htmlFor="total" className="text-sm font-medium">
        Total monthly bill
      </label>
      <input
        id="total"
        type="number"
        min="0"
        inputMode="decimal"
        value={total}
        onChange={(e) => setTotal(e.target.value)}
        placeholder="e.g. 240"
        className="mt-1.5 w-full rounded-lg border border-[color:var(--color-primary)]/20 bg-[color:var(--color-background)] px-4 py-3"
      />

      <label className="mt-5 flex items-center gap-2 text-sm font-medium">
        <input
          type="checkbox"
          checked={custom}
          onChange={(e) => setCustom(e.target.checked)}
          className="h-4 w-4"
        />
        Use a custom / weighted split
      </label>

      <div className="mt-4 space-y-3">
        {people.map((person, i) => (
          <div key={person.id} className="flex items-center gap-3">
            <input
              type="text"
              value={person.name}
              onChange={(e) => updateName(person.id, e.target.value)}
              aria-label={`Name for person ${i + 1}`}
              className="flex-1 rounded-lg border border-[color:var(--color-primary)]/20 bg-[color:var(--color-background)] px-3 py-2 text-sm"
            />
            {custom && (
              <input
                type="number"
                min="0"
                value={person.weight}
                onChange={(e) => updateWeight(person.id, e.target.value)}
                aria-label={`Weight for ${person.name}`}
                className="w-20 rounded-lg border border-[color:var(--color-primary)]/20 bg-[color:var(--color-background)] px-3 py-2 text-sm"
              />
            )}
            <span className="w-24 shrink-0 text-right text-sm font-semibold">
              £{shares[i].toFixed(2)}
            </span>
            <button
              type="button"
              onClick={() => removePerson(person.id)}
              className="text-xs text-[color:var(--color-slate-dark)] underline"
              aria-label={`Remove ${person.name}`}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addPerson}
        className="mt-4 rounded-full border border-[color:var(--color-primary)]/20 px-5 py-2 text-sm font-medium hover:border-[color:var(--color-accent)]"
      >
        Add person
      </button>
    </div>
  );
}
