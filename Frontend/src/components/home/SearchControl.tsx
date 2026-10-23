import type { ReactNode } from "react"

interface SearchControlProps {
  eyebrow: string
  value: string
  children?: ReactNode
  isOpen?: boolean
  onClick?: () => void
  options?: string[]
  onSelectOption?: (val: string) => void
}

export default function SearchControl({
  eyebrow,
  value,
  children,
  isOpen = false,
  onClick,
  options = [],
  onSelectOption,
}: SearchControlProps) {
  return (
    <div className={`search-control-wrap ${isOpen ? "active" : ""}`}>
      <button
        className="search-control"
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onClick?.()
        }}
        aria-expanded={isOpen}
      >
        <span>{eyebrow}</span>
        <strong>
          {children}
          {value}
        </strong>
        <svg
          aria-hidden="true"
          className={`search-arrow ${isOpen ? "rotated" : ""}`}
          fill="none"
          height="12"
          viewBox="0 0 20 20"
          width="12"
        >
          <path
            d="m5 7.5 5 5 5-5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
        </svg>
      </button>

      {isOpen && options.length > 0 && (
        <ul className="search-dropdown" role="listbox">
          {options.map((option) => (
            <li key={option}>
              <button
                type="button"
                className={`search-option ${
                  value === option ? "selected" : ""
                }`}
                onClick={(e) => {
                  e.stopPropagation()
                  onSelectOption?.(option)
                }}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
