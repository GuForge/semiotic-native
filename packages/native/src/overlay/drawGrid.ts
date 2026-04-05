export interface GridConfig {
  orientation: "horizontal" | "vertical"
  positions: number[]
  length: number
  style?: "solid" | "dashed" | "dotted"
  color?: string
  opacity?: number
}

export function drawGrid(ctx: any, config: GridConfig): void {
  const { orientation, positions, length, color = "#e0e0e0", opacity = 0.5 } = config

  ctx.save()
  ctx.globalAlpha = opacity
  ctx.strokeStyle = color
  ctx.lineWidth = 1

  if (config.style === "dashed") {
    ctx.setLineDash([4, 4])
  } else if (config.style === "dotted") {
    ctx.setLineDash([1, 3])
  } else {
    ctx.setLineDash([])
  }

  for (const pos of positions) {
    ctx.beginPath()
    if (orientation === "horizontal") {
      ctx.moveTo(0, pos)
      ctx.lineTo(length, pos)
    } else {
      ctx.moveTo(pos, 0)
      ctx.lineTo(pos, length)
    }
    ctx.stroke()
  }

  ctx.restore()
}
