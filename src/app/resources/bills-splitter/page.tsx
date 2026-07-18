import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import BillsSplitter from "./BillsSplitter";

export const metadata: Metadata = {
  title: "Bills Splitter",
  description:
    "Split a total monthly bill across any household, evenly or by custom weighting.",
};

export default function Page() {
  return (
    <ToolShell
      title="Bills Splitter"
      intro="Useful for any household split: flatmates, couples, or family, not tied to any particular letting arrangement."
    >
      <BillsSplitter />
    </ToolShell>
  );
}
