import React from "react"
import { View, Text, StyleSheet } from "react-native"

export interface NativeTooltipProps {
  x: number
  y: number
  datum: any
  chartWidth: number
  chartHeight: number
  margin: { top: number; right: number; bottom: number; left: number }
  content?: (datum: any) => React.ReactNode
  visible?: boolean
}

/**
 * Tooltip rendered as an absolute-positioned RN View.
 * Auto-flips when near chart edges.
 */
export function NativeTooltip(props: NativeTooltipProps) {
  const { x, y, datum, chartWidth, chartHeight, margin, content, visible = true } = props

  if (!visible || !datum) return null

  // Compute position with auto-flip
  const tooltipWidth = 150
  const tooltipHeight = 60
  const flipX = (x + margin.left + tooltipWidth) > (chartWidth + margin.left + margin.right)
  const flipY = (y + margin.top + tooltipHeight) > (chartHeight + margin.top + margin.bottom)

  const left = flipX ? x + margin.left - tooltipWidth - 8 : x + margin.left + 8
  const top = flipY ? y + margin.top - tooltipHeight - 8 : y + margin.top + 8

  return (
    <View style={[styles.container, { left, top }]}>
      {content ? content(datum) : (
        <View style={styles.default}>
          <Text style={styles.text}>
            {typeof datum === "object" ? JSON.stringify(datum, null, 1).slice(0, 100) : String(datum)}
          </Text>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    zIndex: 10,
  },
  default: {
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    borderRadius: 4,
    padding: 8,
    maxWidth: 200,
  },
  text: {
    color: "#ffffff",
    fontSize: 12,
  },
})
