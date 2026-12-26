import HomeLayout from "@/layouts/HomeLayout";
import Home, { eyebrow, headline, intro, faqs } from "@/content/Home";

const page = {
  slug: "/",
  title: "Mesa Bankruptcy Attorney",
  description:
    "Compare Chapter 7 and Chapter 13, learn how bankruptcy affects collections, and request a free remote consultation with an Arizona bankruptcy attorney.",
  eyebrow,
  headline,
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
