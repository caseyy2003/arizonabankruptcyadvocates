import { site } from "./site";

export const services = [
  {
    label: "Chapter 7 Bankruptcy",
    href: "/chapter-7-bankruptcy",
    icon: "document",
  },
  {
    label: "Chapter 13 Bankruptcy",
    href: "/chapter-13-bankruptcy",
    icon: "calendar",
  },
  {
    label: "Creditor Protection",
    href: "/creditor-protection",
    icon: "shield",
  },
];

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Bankruptcy", children: services },
  { label: "About Us", href: "/#about" },
  { label: "FAQs", href: "/#faqs" },
  { label: "Contact", href: site.consultation },
];
