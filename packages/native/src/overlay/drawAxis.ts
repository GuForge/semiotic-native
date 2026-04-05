export interface AxisConfig {
  orient: "top" | "bottom" | "left" | "right"
  tickCount?: number
  tickFormat?: (value: any) => string
  includeMax?: boolean
  showGrid?: boolean
  gridStyle?: "solid" | "dashed" | "dotted"
  gridLength?: number
  color?: string
  tickSize?: number
  labelPadding?: number
  fontSize?: number
}

export interface AxisTick {
  position: number
  label: string
  value: any
}

/**
 * Compute tick marks from a d3 scale.
 * Deduplicates adjacent identical labels.
 * Optionally forces domain max as a tick.
 */
export function computeAxisTicks(scale: any, config: AxisConfig): AxisTick[] {
  const { tickCount = 5, tickFormat, includeMax = false } = config
  const domain = scale.domain()
  let tickValues: any[] = scale.ticks ? scale.ticks(tickCount) : domain
  const format = tickFormat ?? (scale.tickFormat ? scale.tickFormat(tickCount) : String)

  if (includeMax && domain.length >= 2) {
    const maxVal = domain[domain.length - 1]
    if (!tickValues.some((v: any) => v === maxVal)) {
      tickValues = [...tickValues, maxVal]
    }
  }

  const raw: AxisTick[] = tickValues.map((v: any) => ({
    position: scale(v) as number,
    label: format(v),
    value: v,
  }))

  // Deduplicate adjacent identical labels
  const deduped: AxisTick[] = []
  for (const tick of raw) {
    if (deduped.length === 0 || deduped[deduped.length - 1].label !== tick.label) {
      deduped.push(tick)
    }
  }
  return deduped
}

/**
 * Draw an axis on the Skia canvas context.
 */
export function drawAxis(
  ctx: any,
  scale: any,
  config: AxisConfig,
  chartWidth: number,
  chartHeight: number
): void {
  const {
    orient,
    color = "#333333",
    tickSize = 6,
    labelPadding = 8,
    fontSize = 11,
  } = config
  const ticks = computeAxisTicks(scale, config)

  ctx.save()
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = 1
  ctx.font = `${fontSize}px sans-serif`
  ctx.setLineDash([])

  for (const tick of ticks) {
    ctx.beginPath()
    switch (orient) {
      case "bottom":
        ctx.moveTo(tick.position, chartHeight)
        ctx.lineTo(tick.position, chartHeight + tickSize)
        ctx.stroke()
        ctx.textAlign = "center"
        ctx.textBaseline = "top"
        ctx.fillText(tick.label, tick.position, chartHeight + tickSize + labelPadding)
        break
      case "top":
        ctx.moveTo(tick.position, 0)
        ctx.lineTo(tick.position, -tickSize)
        ctx.stroke()
        ctx.textAlign = "center"
        ctx.textBaseline = "bottom"
        ctx.fillText(tick.label, tick.position, -tickSize - labelPadding)
        break
      case "left":
        ctx.moveTo(0, tick.position)
        ctx.lineTo(-tickSize, tick.position)
        ctx.stroke()
        ctx.textAlign = "right"
        ctx.textBaseline = "middle"
        ctx.fillText(tick.label, -tickSize - labelPadding, tick.position)
        break
      case "right":
        ctx.moveTo(chartWidth, tick.position)
        ctx.lineTo(chartWidth + tickSize, tick.position)
        ctx.stroke()
        ctx.textAlign = "left"
        ctx.textBaseline = "middle"
        ctx.fillText(tick.label, chartWidth + tickSize + labelPadding, tick.position)
        break
    }
  }

  // Draw axis baseline
  ctx.beginPath()
  switch (orient) {
    case "bottom":
      ctx.moveTo(0, chartHeight)
      ctx.lineTo(chartWidth, chartHeight)
      break
    case "top":
      ctx.moveTo(0, 0)
      ctx.lineTo(chartWidth, 0)
      break
    case "left":
      ctx.moveTo(0, 0)
      ctx.lineTo(0, chartHeight)
      break
    case "right":
      ctx.moveTo(chartWidth, 0)
      ctx.lineTo(chartWidth, chartHeight)
      break
  }
  ctx.stroke()

  ctx.restore()
}
