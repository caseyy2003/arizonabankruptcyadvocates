import HomeLayout from "@/layouts/HomeLayout";
import Home, { intro, faqs } from "@/content/Home";

const page = {
  slug: "/",
  title: "Arizona Bankruptcy Attorneys",
  description:
    "Compare Chapter 7 and Chapter 13, learn how bankruptcy affects collections, and request a free remote consultation with an Arizona bankruptcy attorney.",
  intro,
  faqs,
};

export default function HomePage() {
  return (
    <HomeLayout page={page}>
      <Home />
    </HomeLayout>
  );
}
