import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import MovingChecklist from "./MovingChecklist";

export const metadata: Metadata = {
  title: "Moving-City Checklist & Cost Estimator",
  description:
    "A practical checklist for relocating in the UK, with typical cost ranges per category.",
};

export default function Page() {
  return (
    <ToolShell
      title="Moving-City Checklist & Cost Estimator"
      intro="Tick off what applies to your move to see a rough estimated total. These are typical ranges, not quotes."
    >
      <MovingChecklist />
    </ToolShell>
  );
}
