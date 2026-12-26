export const site = {
  name: "Arizona Bankruptcy Advocates",
  url: "https://www.arizonabankruptcyadvocates.com",
  phone: "(480) 676-9579",
  // Supply the registered business name once the DBA disclosure is confirmed.
  legalName: "",
  image: "/img/sonoran-sunset.webp",
  consultation: "/consultation-request",
  // Set the intake destination only after verifying it with the firm.
  intakeUrl: process.env.NEXT_PUBLIC_INTAKE_URL || "",
};

export const phoneHref = "tel:+1" + site.phone.replace(/\D/g, "");
