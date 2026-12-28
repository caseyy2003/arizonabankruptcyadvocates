const paths = {
  arrow: <path d="M3 12h17m-7-7 7 7-7 7" />,
  down: <path d="M5 9l7 7 7-7" />,
  menu: <path d="M2 5h20M2 12h20M2 19h20" />,
  close: <path d="m5 5 14 14M5 19 19 5" />,
  phone: (
    <path d="M6.5 2.5h-2A2 2 0 0 0 2.4 5a20 20 0 0 0 16.7 16.6 2 2 0 0 0 2.4-2.1v-2a2 2 0 0 0-1.4-2l-3.5-1a2 2 0 0 0-2 .5l-1.4 1.5a16 16 0 0 1-5.7-5.7L9 9.4a2 2 0 0 0 .5-2l-1-3.5a2 2 0 0 0-2-1.4Z" />
  ),
  document: (
    <>
      <path d="M13 2H5v20h14V8l-6-6v6h6M8 12h8M8 15h5" />
      <path stroke="var(--copper)" d="m10 18 2 2 8-8" />
    </>
  ),
  calendar: (
    <>
      <rect x="2" y="5" width="20" height="17" rx="2" />
      <path d="M2 10h20M7 2v6m10-6v6" />
      <path stroke="var(--copper)" d="m8 16 3 3 5-6" />
    </>
  ),
  paycheck: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M13 10h6m-6 4h4" />
      <path
        stroke="var(--copper)"
        d="M10 9H7.5a1.5 1.5 0 0 0 0 3h1a1.5 1.5 0 0 1 0 3H6m2-7v1m0 6v1"
      />
    </>
  ),
  house: (
    <>
      <path d="m2 11 10-9 10 9M5 8.5V21h14V8.5" />
      <path stroke="var(--copper)" d="M10 21v-8h4v8" />
    </>
  ),
  courthouse: (
    <>
      <path d="M2 8 12 3l10 5H2Zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20" />
      <path stroke="var(--copper)" d="M4 19h16" />
    </>
  ),
  car: (
    <>
      <path d="m4 10 2-5h12l2 5m-16 0h16l2 3v5H2v-5l2-3Zm0 8v2h2v-2m12 0v2h2v-2" />
      <path stroke="var(--copper)" d="M5 14h3m8 0h3" />
    </>
  ),
};

export default function Icon({ name, size = 20 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={size > 30 ? 1.25 : 1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
