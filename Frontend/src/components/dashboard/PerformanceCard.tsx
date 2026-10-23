import { useState } from "react"

export default function PerformanceCard() {
  const [period, setPeriod] = useState("1Y")
  const periods = ["1M", "6M", "1Y", "ALL"]

  return (
    <section className="performance-card">
      <div className="dashboard-card-heading">
        <div>
          <h2>Portfolio performance</h2>
          <p>Investment value over time</p>
        </div>
        <div className="chart-periods">
          {periods.map((item) => (
            <button
              className={period === item ? "active" : ""}
              key={item}
              onClick={() => setPeriod(item)}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="portfolio-chart">
        <div className="chart-labels">
          <span>$300k</span>
          <span>$250k</span>
          <span>$200k</span>
          <span>$150k</span>
        </div>
        <svg
          aria-label={`Portfolio chart for ${period}`}
          preserveAspectRatio="none"
          viewBox="0 0 700 230"
        >
          <defs>
            <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#829477" stopOpacity=".28" />
              <stop offset="100%" stopColor="#829477" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 205 C60 190 85 198 130 168 S220 158 260 130 S345 144 390 100 S470 90 510 65 S600 72 700 25 V230 H0Z"
            fill="url(#chartFill)"
          />
          <path
            d="M0 205 C60 190 85 198 130 168 S220 158 260 130 S345 144 390 100 S470 90 510 65 S600 72 700 25"
            fill="none"
            stroke="#617557"
            strokeLinecap="round"
            strokeWidth="3"
          />
          <circle cx="700" cy="25" fill="#617557" r="5" />
        </svg>
        <div className="chart-months">
          <span>Apr</span>
          <span>Jun</span>
          <span>Aug</span>
          <span>Oct</span>
          <span>Dec</span>
          <span>Feb</span>
          <span>Mar</span>
        </div>
      </div>
    </section>
  )
}
