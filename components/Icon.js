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
  shield: (
    <>
      <path d="M12 2 3 6v5c0 5 4 9 9 11 5-2 9-6 9-11V6Z" />
      <path stroke="var(--copper)" d="m8 12 3 3 5-6" />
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
