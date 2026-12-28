import { site } from "./site";

const bankruptcyTopics = [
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
];

const servicesPage = { label: "Services", href: "/services" };

export const services = [
  ...bankruptcyTopics,
  { ...servicesPage, label: "All Bankruptcy Services" },
];

export const navigation = [
  { label: "Home", href: "/" },
  servicesPage,
  { label: "Bankruptcy", children: bankruptcyTopics },
  { label: "About Us", href: "/#about" },
  { label: "FAQs", href: "/#faqs" },
  { label: "Contact", href: site.consultation },
];
