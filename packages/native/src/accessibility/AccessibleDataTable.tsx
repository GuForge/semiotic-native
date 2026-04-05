import React from "react"
import { View, Text, StyleSheet } from "react-native"

export interface AccessibleDataTableProps {
  data: any[]
  columns: string[]
  title?: string
}

/**
 * Screen-reader-only data table for chart accessibility.
 * Renders as a hidden View tree with accessibility roles.
 */
export function AccessibleDataTable({ data, columns, title }: AccessibleDataTableProps) {
  if (!data || data.length === 0) return null

  return (
    <View
      style={styles.srOnly}
      accessibilityRole="summary"
      accessibilityLabel={title ? `Data table: ${title}` : "Chart data table"}
    >
      {data.slice(0, 100).map((row, i) => (
        <View key={i} accessibilityRole="text">
          <Text>
            {columns.map(col => `${col}: ${row[col] ?? ""}`).join(", ")}
          </Text>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  srOnly: {
    position: "absolute",
    width: 1,
    height: 1,
    overflow: "hidden",
    opacity: 0,
  },
})
