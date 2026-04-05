import { parseCSSColor } from "./cssColorParser"
import { parseCSSFont } from "./cssFontParser"
import { SkiaGradientAdapter } from "./SkiaGradientAdapter"

interface ContextState {
  fillStyle: string | SkiaGradientAdapter
  strokeStyle: string | SkiaGradientAdapter
  lineWidth: number
  lineCap: string
  lineJoin: string
  globalAlpha: number
  lineDash: number[]
  font: string
  textAlign: string
  textBaseline: string
  shadowColor: string
  shadowBlur: number
  shadowOffsetY: number
}

function defaultState(): ContextState {
  return {
    fillStyle: "#000000",
    strokeStyle: "#000000",
    lineWidth: 1,
    lineCap: "butt",
    lineJoin: "miter",
    globalAlpha: 1,
    lineDash: [],
    font: "10px sans-serif",
    textAlign: "start",
    textBaseline: "alphabetic",
    shadowColor: "rgba(0,0,0,0)",
    shadowBlur: 0,
    shadowOffsetY: 0,
  }
}

export class SkiaCanvasContext {
  private canvas: any
  private Skia: any
  private stateStack: ContextState[] = []
  private state: ContextState
  private currentPath: any

  constructor(canvas: any, Skia: any) {
    this.canvas = canvas
    this.Skia = Skia
    this.state = defaultState()
    this.currentPath = Skia.Path.Make()
  }

  // ── Style properties ──────────────────────────────────────────────
  get fillStyle() { return this.state.fillStyle }
  set fillStyle(v: any) { this.state.fillStyle = v }

  get strokeStyle() { return this.state.strokeStyle }
  set strokeStyle(v: any) { this.state.strokeStyle = v }

  get lineWidth() { return this.state.lineWidth }
  set lineWidth(v: number) { this.state.lineWidth = v }

  get lineCap() { return this.state.lineCap }
  set lineCap(v: string) { this.state.lineCap = v }

  get lineJoin() { return this.state.lineJoin }
  set lineJoin(v: string) { this.state.lineJoin = v }

  get globalAlpha() { return this.state.globalAlpha }
  set globalAlpha(v: number) { this.state.globalAlpha = v }

  get font() { return this.state.font }
  set font(v: string) { this.state.font = v }

  get textAlign() { return this.state.textAlign }
  set textAlign(v: string) { this.state.textAlign = v }

  get textBaseline() { return this.state.textBaseline }
  set textBaseline(v: string) { this.state.textBaseline = v }

  get shadowColor() { return this.state.shadowColor }
  set shadowColor(v: string) { this.state.shadowColor = v }

  get shadowBlur() { return this.state.shadowBlur }
  set shadowBlur(v: number) { this.state.shadowBlur = v }

  get shadowOffsetY() { return this.state.shadowOffsetY }
  set shadowOffsetY(v: number) { this.state.shadowOffsetY = v }

  // ── State stack ───────────────────────────────────────────────────
  save(): void {
    this.stateStack.push({ ...this.state })
    this.canvas.save()
  }

  restore(): void {
    const prev = this.stateStack.pop()
    if (prev) this.state = prev
    this.canvas.restore()
  }

  // ── Transforms ────────────────────────────────────────────────────
  setTransform(a: number, b: number, c: number, d: number, e: number, f: number): void {
    // Skia 3x3 matrix: [scaleX, skewX, transX, skewY, scaleY, transY, persp0, persp1, persp2]
    this.canvas.concat(this.Skia.Matrix([a, c, e, b, d, f, 0, 0, 1]))
  }

  translate(x: number, y: number): void {
    this.canvas.concat(this.Skia.Matrix([1, 0, x, 0, 1, y, 0, 0, 1]))
  }

  scale(x: number, y: number): void {
    this.canvas.concat(this.Skia.Matrix([x, 0, 0, 0, y, 0, 0, 0, 1]))
  }

  rotate(angle: number): void {
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    this.canvas.concat(this.Skia.Matrix([cos, -sin, 0, sin, cos, 0, 0, 0, 1]))
  }

  // ── Path construction ─────────────────────────────────────────────
  beginPath(): void {
    this.currentPath.reset()
  }

  moveTo(x: number, y: number): void {
    this.currentPath.moveTo(x, y)
  }

  lineTo(x: number, y: number): void {
    this.currentPath.lineTo(x, y)
  }

  arc(x: number, y: number, radius: number, startAngle: number, endAngle: number, ccw = false): void {
    const startDeg = (startAngle * 180) / Math.PI
    let sweepDeg = ((endAngle - startAngle) * 180) / Math.PI
    if (ccw && sweepDeg > 0) sweepDeg -= 360
    if (!ccw && sweepDeg < 0) sweepDeg += 360
    if (Math.abs(sweepDeg) >= 360) sweepDeg = 360

    const rect = { x: x - radius, y: y - radius, width: radius * 2, height: radius * 2 }
    this.currentPath.addArc(rect, startDeg, sweepDeg)
  }

  closePath(): void {
    this.currentPath.close()
  }

  rect(x: number, y: number, w: number, h: number): void {
    this.currentPath.addRect({ x, y, width: w, height: h })
  }

  clip(): void {
    this.canvas.clipPath(this.currentPath, 0, true)
  }

  // ── Drawing ───────────────────────────────────────────────────────
  fill(pathArg?: any): void {
    const paint = this.makePaint("fill")
    const path = (pathArg && pathArg._skiaPath) ? pathArg._skiaPath : this.currentPath
    this.canvas.drawPath(path, paint)
  }

  stroke(pathArg?: any): void {
    const paint = this.makePaint("stroke")
    const path = (pathArg && pathArg._skiaPath) ? pathArg._skiaPath : this.currentPath
    this.canvas.drawPath(path, paint)
  }

  fillRect(x: number, y: number, w: number, h: number): void {
    const paint = this.makePaint("fill")
    this.canvas.drawRect({ x, y, width: w, height: h }, paint)
  }

  strokeRect(x: number, y: number, w: number, h: number): void {
    const paint = this.makePaint("stroke")
    this.canvas.drawRect({ x, y, width: w, height: h }, paint)
  }

  // ── Text ──────────────────────────────────────────────────────────
  fillText(text: string, x: number, y: number): void {
    const paint = this.makePaint("fill")
    const parsed = parseCSSFont(this.state.font)
    const font = this.Skia.Font(null, parsed.size)

    let adjustedX = x
    if (this.state.textAlign === "center") {
      const width = font.getTextWidth?.(text) ?? text.length * parsed.size * 0.6
      adjustedX = x - width / 2
    } else if (this.state.textAlign === "right" || this.state.textAlign === "end") {
      const width = font.getTextWidth?.(text) ?? text.length * parsed.size * 0.6
      adjustedX = x - width
    }

    let adjustedY = y
    if (this.state.textBaseline === "middle") {
      adjustedY = y + parsed.size * 0.35
    } else if (this.state.textBaseline === "top" || this.state.textBaseline === "hanging") {
      adjustedY = y + parsed.size * 0.8
    }

    this.canvas.drawText(text, adjustedX, adjustedY, paint, font)
  }

  // ── Gradients ─────────────────────────────────────────────────────
  createLinearGradient(x0: number, y0: number, x1: number, y1: number): SkiaGradientAdapter {
    return new SkiaGradientAdapter(this.Skia, x0, y0, x1, y1)
  }

  createPattern(_image: any, _repetition: string): any {
    return null // Phase 1 stub
  }

  // ── Line dash ─────────────────────────────────────────────────────
  setLineDash(segments: number[]): void {
    this.state.lineDash = segments
  }

  // ── Image ─────────────────────────────────────────────────────────
  drawImage(_image: any, ..._args: any[]): void {
    // Phase 1 stub
  }

  // ── Internal ──────────────────────────────────────────────────────
  private makePaint(mode: "fill" | "stroke"): any {
    const paint = this.Skia.Paint.Make()

    // PaintStyle: 0 = Fill, 1 = Stroke
    paint.setStyle(mode === "fill" ? 0 : 1)

    const styleValue = mode === "fill" ? this.state.fillStyle : this.state.strokeStyle

    if (styleValue instanceof SkiaGradientAdapter) {
      const shader = styleValue.toShader()
      if (shader) paint.setShader(shader)
      paint.setAlphaf(this.state.globalAlpha)
    } else if (typeof styleValue === "string") {
      const [r, g, b, a] = parseCSSColor(styleValue)
      paint.setColor(this.Skia.Color(r / 255, g / 255, b / 255, a * this.state.globalAlpha))
    }

    if (mode === "stroke") {
      paint.setStrokeWidth(this.state.lineWidth)

      const capMap: Record<string, number> = { butt: 0, round: 1, square: 2 }
      paint.setStrokeCap(capMap[this.state.lineCap] ?? 0)

      const joinMap: Record<string, number> = { miter: 0, round: 1, bevel: 2 }
      paint.setStrokeJoin(joinMap[this.state.lineJoin] ?? 0)

      if (this.state.lineDash.length > 0) {
        paint.setPathEffect(this.Skia.PathEffect.MakeDash(this.state.lineDash, 0))
      }
    }

    if (this.state.shadowBlur > 0) {
      paint.setMaskFilter(this.Skia.MaskFilter.MakeBlur(0, this.state.shadowBlur / 2, false))
    }

    return paint
  }
}
