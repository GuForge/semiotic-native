export interface LegendItem {
  label: string
  color: string
}

export interface LegendHitArea {
  label: string
  x: number
  y: number
  width: number
  height: number
}

export interface LegendConfig {
  items: LegendItem[]
  position: "top" | "bottom" | "left" | "right"
  fontSize?: number
  swatchSize?: number
  gap?: number
  padding?: number
}

/**
 * Draw a legend on the Skia canvas context.
 * Returns hit areas for each legend item (for gesture-based interaction).
 */
export function drawLegend(ctx: any, config: LegendConfig, chartWidth: number, chartHeight: number): LegendHitArea[] {
  const {
    items,
    position,
    fontSize = 11,
    swatchSize = 12,
    gap = 8,
    padding = 16,
  } = config

  if (items.length === 0) return []

  const hitAreas: LegendHitArea[] = []
  const isHorizontal = position === "top" || position === "bottom"

  ctx.save()
  ctx.font = `${fontSize}px sans-serif`

  if (isHorizontal) {
    // Horizontal layout: items flow left to right
    const y = position === "top" ? -padding - swatchSize : chartHeight + padding + fontSize + gap
    let x = 0

    for (const item of items) {
      // Draw color swatch
      ctx.fillStyle = item.color
      ctx.fillRect(x, y, swatchSize, swatchSize)

      // Draw label
      ctx.fillStyle = "#333333"
      ctx.textAlign = "left"
      ctx.textBaseline = "middle"
      ctx.fillText(item.label, x + swatchSize + 4, y + swatchSize / 2)

      const itemWidth = swatchSize + 4 + item.label.length * fontSize * 0.6
      hitAreas.push({ label: item.label, x, y, width: itemWidth, height: swatchSize })

      x += itemWidth + gap
    }
  } else {
    // Vertical layout: items flow top to bottom
    const x = position === "left" ? -padding - 80 : chartWidth + padding
    let y = 0

    for (const item of items) {
      ctx.fillStyle = item.color
      ctx.fillRect(x, y, swatchSize, swatchSize)

      ctx.fillStyle = "#333333"
      ctx.textAlign = "left"
      ctx.textBaseline = "middle"
      ctx.fillText(item.label, x + swatchSize + 4, y + swatchSize / 2)

      const itemWidth = swatchSize + 4 + item.label.length * fontSize * 0.6
      hitAreas.push({ label: item.label, x, y, width: itemWidth, height: swatchSize })

      y += swatchSize + gap
    }
  }

  ctx.restore()
  return hitAreas
}
