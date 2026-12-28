const CONSULTATION_FORM_URL =
  "https://form.jotform.com/260117031306037?source=ABA";

export function getServerSideProps() {
  return {
    redirect: {
      destination: CONSULTATION_FORM_URL,
      permanent: false,
    },
  };
}

export default function ConsultationPage() {
  return null;
}
