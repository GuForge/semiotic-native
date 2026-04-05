import {
  useRef,
  useState,
  useCallback,
  forwardRef,
  useImperativeHandle,
} from "react"
import { NativeFrame } from "./NativeFrame"
import { useGestureHandlers } from "./useGestureHandlers"
import { drawAxis, computeAxisTicks } from "../overlay/drawAxis"
import { drawGrid } from "../overlay/drawGrid"
import type { SkiaCanvasContext } from "../adapter/SkiaCanvasContext"

export interface NativeOrdinalFrameProps {
  chartType: string
  width?: number
  height?: number
  margin?: { top: number; right: number; bottom: number; left: number }
  Skia: any
  data?: any[]
  oAccessor?: string | ((d: any) => string)
  rAccessor?: string | ((d: any) => number)
  colorBy?: string | ((d: any) => string)
  projection?: "vertical" | "horizontal" | "radial"
  showGrid?: boolean
  showAxes?: boolean
  hoverRadius?: number
  title?: string
  onObservation?: (event: any) => void
  onClick?: (datum: any, coords: { x: number; y: number }) => void
  renderers?: Array<
    (ctx: any, nodes: any[], scales: any, layout: any) => void
  >
  scene?: any[]
  scales?: any
}

export interface NativeOrdinalFrameHandle {
  push(datum: any): void
  pushMany(data: any[]): void
  clear(): void
  getData(): any[]
}

/**
 * React Native equivalent of StreamOrdinalFrame.
 * Renders ordinal data (bar, pie, swarm, boxplot, etc.) via Skia Canvas
 * using semiotic's canvas renderers through the SkiaCanvasContext adapter.
 *
 * Supports projections: vertical, horizontal, and radial (pie/donut).
 * For radial projection, the canvas is translated to center before rendering.
 */
export const NativeOrdinalFrame = forwardRef<
  NativeOrdinalFrameHandle,
  NativeOrdinalFrameProps
>((props, ref) => {
  const {
    chartType: _chartType,
    width = 600,
    height = 400,
    margin = { top: 20, right: 20, bottom: 40, left: 50 },
    Skia,
    projection = "vertical",
    showGrid = false,
    showAxes = true,
    hoverRadius = 30,
    title,
    onObservation,
    onClick,
    renderers = [],
    scene: externalScene,
    scales: externalScales,
  } = props

  const [internalScene, setInternalScene] = useState<any[]>([])
  const [internalScales, setInternalScales] = useState<any>(null)
  const dataRef = useRef<any[]>([])

  const scene = externalScene ?? internalScene
  const scales = externalScales ?? internalScales

  const chartWidth = width - margin.left - margin.right
  const chartHeight = height - margin.top - margin.bottom
  const layout = { width: chartWidth, height: chartHeight }

  // Push API
  useImperativeHandle(
    ref,
    () => ({
      push(datum: any) {
        dataRef.current.push(datum)
        // Scene recomputation would happen via PipelineStore in full integration
      },
      pushMany(items: any[]) {
        dataRef.current.push(...items)
      },
      clear() {
        dataRef.current = []
        setInternalScene([])
        setInternalScales(null)
      },
      getData() {
        return dataRef.current
      },
    }),
    [],
  )

  // Hit testing for ordinal scene nodes: rects (bars), points (swarm), wedges (pie/donut)
  const findNearestNode = useCallback(
    (scn: any[], px: number, py: number, maxDist: number) => {
      for (const node of scn) {
        if (node.type === "rect") {
          if (
            px >= node.x &&
            px <= node.x + node.w &&
            py >= node.y &&
            py <= node.y + node.h
          ) {
            return { node }
          }
        }
        if (node.type === "point") {
          const dx = node.x - px
          const dy = node.y - py
          if (Math.sqrt(dx * dx + dy * dy) <= maxDist) {
            return { node }
          }
        }
        if (node.type === "wedge") {
          // Distance from center check for pie/donut
          const dx = px - (node.cx || 0)
          const dy = py - (node.cy || 0)
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (
            dist <= (node.outerRadius || 100) &&
            dist >= (node.innerRadius || 0)
          ) {
            return { node }
          }
        }
      }
      return null
    },
    [],
  )

  const gestureHandlers = useGestureHandlers(
    scene,
    hoverRadius,
    findNearestNode,
    onObservation,
    onClick,
  )

  const handleDraw = useCallback(
    (ctx: SkiaCanvasContext, cw: number, ch: number) => {
      if (!scales && renderers.length === 0) return

      // For radial projection, translate to center before rendering
      if (projection === "radial") {
        ctx.save()
        ctx.translate(cw / 2, ch / 2)
      }

      // Draw grid (non-radial only)
      if (
        showGrid &&
        scales &&
        scales.o &&
        scales.r &&
        projection !== "radial"
      ) {
        const rTicks = computeAxisTicks(scales.r, { orient: "left" })
        drawGrid(ctx as any, {
          orientation: "horizontal",
          positions: rTicks.map((t: any) => t.position),
          length: cw,
        })
      }

      // Dispatch to renderers
      for (const renderer of renderers) {
        renderer(ctx as any, scene, scales, layout)
      }

      if (projection === "radial") {
        ctx.restore()
      }

      // Draw axes (non-radial only)
      if (showAxes && scales && projection !== "radial") {
        if (scales.r) {
          drawAxis(ctx as any, scales.r, { orient: "left" }, cw, ch)
        }
        if (scales.o) {
          drawAxis(ctx as any, scales.o, { orient: "bottom" }, cw, ch)
        }
      }
    },
    [scales, scene, renderers, layout, showGrid, showAxes, projection],
  )

  return (
    <NativeFrame
      width={width}
      height={height}
      margin={margin}
      Skia={Skia}
      renderChart={handleDraw}
      onTap={gestureHandlers.onTap}
      onPanUpdate={gestureHandlers.onPanUpdate}
      onPanEnd={gestureHandlers.onPanEnd}
      accessibilityLabel={title}
    />
  )
})

NativeOrdinalFrame.displayName = "NativeOrdinalFrame"
