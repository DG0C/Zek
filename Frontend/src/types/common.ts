export interface Metric {
  value: string
  label: string
}

export interface AboutStep {
  number: string
  title: string
  text: string
}

export type DashboardIconName = "grid" | "home" | "wallet" | "chart" | "settings" | "message" | "plus" | "user" | "check" | "phone" | "mail"
