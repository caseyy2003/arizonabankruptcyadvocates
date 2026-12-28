import { site } from "./site";

export const services = [
  {
    label: "Chapter 7 Bankruptcy",
    href: "/chapter-7-bankruptcy",
  },
  {
    label: "Chapter 13 Bankruptcy",
    href: "/chapter-13-bankruptcy",
  },
  {
    label: "Creditor Protection",
    href: "/creditor-protection",
  },
  { label: "All Bankruptcy Services", href: "/services" },
];

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Bankruptcy", children: services },
  { label: "About Us", href: "/#about" },
  { label: "FAQs", href: "/#faqs" },
  { label: "Contact", href: site.consultation },
];
