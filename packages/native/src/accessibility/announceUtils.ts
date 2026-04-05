import { AccessibilityInfo } from "react-native"

/**
 * Announce a message to screen readers.
 * Use for hover/click feedback on chart data points.
 */
export function announceForAccessibility(message: string): void {
  AccessibilityInfo.announceForAccessibility(message)
}

/**
 * Build a human-readable description of a data point for screen readers.
 */
export function describeDataPoint(datum: any, fields?: string[]): string {
  if (!datum || typeof datum !== "object") return String(datum ?? "")

  const keys = fields ?? Object.keys(datum)
  return keys
    .filter(k => datum[k] != null)
    .map(k => `${k}: ${datum[k]}`)
    .join(", ")
}
