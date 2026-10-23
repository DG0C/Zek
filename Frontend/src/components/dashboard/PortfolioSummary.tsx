import Button from "../common/Button"
import Arrow from "../common/Arrow"
import { useRouter } from "../../context/RouterContext"

interface PortfolioSummaryProps {
  totalValue?: string
  changeRate?: string
  annualReturns?: string
  averageYield?: string
  activeProperties?: string
  marketsCount?: number
  nextDistribution?: string
  distributionDate?: string
}

export default function PortfolioSummary({
  totalValue = "$284,650.00",
  changeRate = "+12.4%",
  annualReturns = "$24,860",
  averageYield = "8.73% average yield",
  activeProperties = "04",
  marketsCount = 3,
  nextDistribution = "$1,840",
  distributionDate = "Expected Apr 01",
}: PortfolioSummaryProps) {
  const { navigate } = useRouter()

  return (
    <section className="portfolio-summary">
      <div className="portfolio-value">
        <div>
          <span>Total portfolio value</span>
          <strong>{totalValue}</strong>
          <p>
            <b>{changeRate}</b> since last year
          </p>
        </div>
        <Button onClick={() => navigate("/properties")}>
          Add investment <Arrow />
        </Button>
      </div>
      <div className="summary-stat">
        <span>Annual returns</span>
        <strong>{annualReturns}</strong>
        <small>{averageYield}</small>
      </div>
      <div className="summary-stat">
        <span>Active properties</span>
        <strong>{activeProperties}</strong>
        <small>Across {marketsCount} markets</small>
      </div>
      <div className="summary-stat">
        <span>Next distribution</span>
        <strong>{nextDistribution}</strong>
        <small>{distributionDate}</small>
      </div>
    </section>
  )
}
