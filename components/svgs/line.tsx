export default function Line() {
  return (
    <svg
      className="w-90 h-auto"
      viewBox="0 0 700 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M40 140
           C 90 70, 160 210, 230 120
           C 300 30, 360 210, 440 120
           C 520 40, 590 210, 660 100"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.95"
      />
      <path
        d="M55 148
           C 110 95, 160 190, 220 135
           C 290 75, 360 190, 430 132
           C 500 80, 585 190, 650 112"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.22"
      />
    </svg>
  );
}
