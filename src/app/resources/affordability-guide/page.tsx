import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import AffordabilityGuide from "./AffordabilityGuide";

export const metadata: Metadata = {
  title: "Rent Affordability Guide",
  description:
    "Get a suggested UK rent range from your take-home pay, using the common 30-35% of net income guideline.",
};

export default function Page() {
  return (
    <ToolShell
      title="Rent Affordability Guide"
      intro="A quick, general way to sanity-check what proportion of your income rent might comfortably take up."
    >
      <AffordabilityGuide />
    </ToolShell>
  );
}
