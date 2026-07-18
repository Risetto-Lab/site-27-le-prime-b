import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import DepositCalculator from "./DepositCalculator";

export const metadata: Metadata = {
  title: "UK Tenancy Deposit Cap Calculator",
  description:
    "Work out the maximum lawful deposit for a UK rental under the Tenant Fees Act 2019, as amended by the Renters' Rights Act 2025.",
};

export default function Page() {
  return (
    <ToolShell
      title="UK Tenancy Deposit Cap Calculator"
      intro="Enter the rent to see the maximum deposit a landlord can lawfully ask for."
      footnote="General guidance, not legal advice. For a specific dispute, contact Shelter or Citizens Advice."
    >
      <DepositCalculator />
    </ToolShell>
  );
}
