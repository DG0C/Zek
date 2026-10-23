interface ArrowProps {
  direction?: "right" | "down"
}

export default function Arrow({ direction = "right" }: ArrowProps) {
  return (
    <svg
      aria-hidden="true"
      className={direction === "down" ? "rotate-90" : ""}
      fill="none"
      height="14"
      viewBox="0 0 24 24"
      width="14"
    >
      <path
        d="M5 12h14M14 7l5 5-5 5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  )
}
