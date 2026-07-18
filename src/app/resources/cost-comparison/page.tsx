import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import CostComparison from "./CostComparison";

export const metadata: Metadata = {
  title: "Renting Alone vs. Renting Together Cost Comparison",
  description:
    "Compare the total monthly cost of renting alone versus renting together, using your own figures.",
};

export default function Page() {
  return (
    <ToolShell
      title="Renting Alone vs. Renting Together"
      intro="Enter your own numbers for each scenario to see the total monthly cost and the difference between them."
    >
      <CostComparison />
    </ToolShell>
  );
}
