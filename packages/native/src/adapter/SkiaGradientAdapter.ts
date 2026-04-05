import { parseCSSColor } from "./cssColorParser"

interface ColorStop {
  offset: number
  color: string
}

/**
 * Adapter that mimics the CanvasGradient API.
 * Collects color stops, converts to Skia shader when toShader() is called.
 */
export class SkiaGradientAdapter {
  private stops: ColorStop[] = []

  constructor(
    private Skia: any,
    private x0: number,
    private y0: number,
    private x1: number,
    private y1: number,
  ) {}

  addColorStop(offset: number, color: string): void {
    this.stops.push({ offset: Math.max(0, Math.min(1, offset)), color })
    this.stops.sort((a, b) => a.offset - b.offset)
  }

  toShader(): any {
    if (this.stops.length < 2) return null
    const colors = this.stops.map(s => {
      const [r, g, b, a] = parseCSSColor(s.color)
      return this.Skia.Color(r / 255, g / 255, b / 255, a)
    })
    const positions = this.stops.map(s => s.offset)
    return this.Skia.Shader.MakeLinearGradient(
      { x: this.x0, y: this.y0 },
      { x: this.x1, y: this.y1 },
      colors,
      positions,
      0 // TileMode.Clamp
    )
  }
}
