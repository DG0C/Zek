import type { Metric } from "../types"

export function buildLiveMetrics(
  agentsCount: number,
  propertiesCount: number,
  closedCount: number,
): Metric[] {
  return [
    { value: String(agentsCount), label: "ACTIVE\nAGENTS" },
    { value: String(propertiesCount), label: "PROPERTIES\nLISTED" },
    { value: String(closedCount), label: "PROPERTIES\nSOLD / RENTED" },
    { value: "100%", label: "ZERO\nCOMMISSION" },
  ]
}

export const metrics: Metric[] = buildLiveMetrics(0, 0, 0)
