import CreditorProtection from "@/content/CreditorProtection";

const page = {
  slug: "/creditor-protection",
  title: "Bankruptcy and Creditor Protection",
  description:
    "See when filing may pause wage garnishment, foreclosure, or a debt collection lawsuit, and which notices to bring to a consultation.",
};
export default function CreditorProtectionPage() {
  return <CreditorProtection page={page} />;
}
