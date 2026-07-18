import { Check, Minus } from "lucide-react";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import { COMPARE_ROWS } from "@/content/homepage";

export default function CompareTable() {
  return (
    <section className="bg-[color:var(--color-background-alt)] py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <Reveal>
          <SectionLabel index="05" title="Compare the standard" />
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            What we mean by a better standard.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 overflow-x-auto rounded-2xl bg-[color:var(--color-background)] shadow-[0_20px_50px_-20px_rgba(43,42,40,0.16)]">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[color:var(--color-primary)]/10">
                  <th className="px-5 py-4 text-sm font-semibold uppercase tracking-wide text-[color:var(--color-slate-dark)]">
                    &nbsp;
                  </th>
                  <th className="px-5 py-4 text-sm font-semibold uppercase tracking-wide text-[color:var(--color-slate-dark)]">
                    Typical rental
                  </th>
                  <th
                    className="px-5 py-4 text-sm font-semibold uppercase tracking-wide"
                    style={{
                      background:
                        "color-mix(in srgb, var(--color-accent) 14%, transparent)",
                      color: "var(--color-primary)",
                    }}
                  >
                    The L&amp;E standard
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr
                    key={row.feature}
                    className="border-b border-[color:var(--color-primary)]/10 transition-colors last:border-0 hover:bg-[color:var(--color-background-alt)]/60"
                  >
                    <th scope="row" className="px-5 py-5 align-top text-sm font-semibold">
                      {row.feature}
                    </th>
                    <td className="px-5 py-5 align-top text-sm text-[color:var(--color-slate-dark)]">
                      <span className="flex items-start gap-2">
                        <Minus size={16} className="mt-0.5 shrink-0 text-[color:var(--color-slate)]" aria-hidden />
                        {row.typical}
                      </span>
                    </td>
                    <td
                      className="px-5 py-5 align-top text-sm font-medium"
                      style={{
                        background:
                          "color-mix(in srgb, var(--color-accent) 7%, transparent)",
                      }}
                    >
                      <span className="flex items-start gap-2">
                        <Check size={16} className="mt-0.5 shrink-0 text-[color:var(--color-accent)]" aria-hidden />
                        {row.standard}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
