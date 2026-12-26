import "@/styles/variables.css";
import "@/styles/typography.css";
import "@/styles/globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }) {
  const router = useRouter();
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header key={router.pathname} />
      <main id="main" tabIndex={-1}>
        <Component {...pageProps} />
      </main>
      <Footer />
    </>
  );
}
