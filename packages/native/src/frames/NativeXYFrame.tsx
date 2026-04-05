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

export interface NativeXYFrameProps {
  chartType: string
  width?: number
  height?: number
  margin?: { top: number; right: number; bottom: number; left: number }
  Skia: any
  data?: any[]
  xAccessor?: string | ((d: any) => number)
  yAccessor?: string | ((d: any) => number)
  lineBy?: string | ((d: any) => string)
  colorBy?: string | ((d: any) => string)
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

export interface NativeXYFrameHandle {
  push(datum: any): void
  pushMany(data: any[]): void
  clear(): void
  getData(): any[]
}

/**
 * React Native equivalent of StreamXYFrame.
 * Renders data via Skia Canvas using semiotic's canvas renderers
 * through the SkiaCanvasContext adapter.
 */
export const NativeXYFrame = forwardRef<
  NativeXYFrameHandle,
  NativeXYFrameProps
>((props, ref) => {
  const {
    chartType: _chartType,
    width = 600,
    height = 400,
    margin = { top: 20, right: 20, bottom: 40, left: 50 },
    Skia,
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

  // Stub findNearestNode for gesture handling -- will use semiotic/core in full integration
  const findNearestNode = useCallback(
    (scn: any[], px: number, py: number, maxDist: number) => {
      // Simple point distance check for MVP
      for (const node of scn) {
        if (node.type === "point") {
          const dx = node.x - px
          const dy = node.y - py
          if (Math.sqrt(dx * dx + dy * dy) <= maxDist) {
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
      if (!scales) return

      // Draw grid
      if (showGrid && scales.x && scales.y) {
        const xTicks = computeAxisTicks(scales.x, { orient: "bottom" })
        const yTicks = computeAxisTicks(scales.y, { orient: "left" })
        drawGrid(ctx as any, {
          orientation: "vertical",
          positions: xTicks.map((t: any) => t.position),
          length: ch,
        })
        drawGrid(ctx as any, {
          orientation: "horizontal",
          positions: yTicks.map((t: any) => t.position),
          length: cw,
        })
      }

      // Dispatch to renderers
      for (const renderer of renderers) {
        renderer(ctx as any, scene, scales, layout)
      }

      // Draw axes
      if (showAxes && scales.x && scales.y) {
        drawAxis(ctx as any, scales.x, { orient: "bottom" }, cw, ch)
        drawAxis(ctx as any, scales.y, { orient: "left" }, cw, ch)
      }
    },
    [scales, scene, renderers, layout, showGrid, showAxes],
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

NativeXYFrame.displayName = "NativeXYFrame"
