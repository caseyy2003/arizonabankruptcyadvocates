import { site, phoneHref } from "@/config/site";
import Breadcrumbs from "@/components/Breadcrumbs/Breadcrumbs";
import Icon from "@/components/Icon";
import styles from "@/styles/Content.module.css";

// In development and Vercel previews, use the existing ABA site's intake form.
// Production must have a separate, verified intake URL or it will show phone only.
const preview =
  process.env.NODE_ENV === "development" ||
  process.env.NEXT_PUBLIC_VERCEL_ENV === "preview";
const intake = site.intakeUrl || (preview ? site.url + "/" : "");

export default function Consultation({ title }) {
  return (
    <div className={"container " + styles.article}>
      <Breadcrumbs title="Contact" />
      <div className={styles.intro}>
        <h1>{title}</h1>
        <p>
          We offer free remote consultations throughout Arizona. If you have a
          court deadline, garnishment, or foreclosure sale coming up, call and
          tell us the date.
        </p>
      </div>
      <div className={styles.content}>
        <p>
          <a className="button" href={phoneHref}>
            <Icon name="phone" />
            Call {site.phone}
          </a>
        </p>
        {intake && (
          <p>
            <a href={intake}>
              Open the online consultation form
              {!site.intakeUrl && " on our current website"}
            </a>
          </p>
        )}
        <h2>What to have nearby</h2>
        <p>
          A recent pay stub, a rough list of your debts, and any court papers
          can help us focus on the questions that matter most to you. You can
          schedule even if you don’t have everything together.
        </p>
        <p>
          Please don’t send account numbers, Social Security numbers, or
          confidential documents through a contact form.
        </p>
      </div>
    </div>
  );
}
