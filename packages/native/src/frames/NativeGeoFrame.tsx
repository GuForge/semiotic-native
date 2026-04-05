import {
  useRef,
  useState,
  useCallback,
  forwardRef,
  useImperativeHandle,
} from "react"
import { NativeFrame } from "./NativeFrame"
import { useGestureHandlers } from "./useGestureHandlers"
import type { SkiaCanvasContext } from "../adapter/SkiaCanvasContext"

export interface NativeGeoFrameProps {
  chartType?: string
  width?: number
  height?: number
  margin?: { top: number; right: number; bottom: number; left: number }
  Skia: any
  areas?: any[]
  points?: any[]
  flows?: any[]
  projection?: string
  xAccessor?: string | ((d: any) => number)
  yAccessor?: string | ((d: any) => number)
  colorBy?: string | ((d: any) => string)
  sizeBy?: string | ((d: any) => number)
  zoomable?: boolean
  zoomExtent?: [number, number]
  hoverRadius?: number
  title?: string
  onObservation?: (event: any) => void
  onClick?: (datum: any, coords: { x: number; y: number }) => void
  renderers?: Array<(ctx: any, nodes: any[], scales: any, layout: any) => void>
  scene?: any[]
  scales?: any
}

export interface NativeGeoFrameHandle {
  push(datum: any): void
  pushMany(data: any[]): void
  clear(): void
  getData(): any[]
  resetZoom?(): void
}

/**
 * React Native equivalent of StreamGeoFrame.
 * Renders geographic data (areas, points, flows) via Skia Canvas
 * using semiotic's canvas renderers through the SkiaCanvasContext adapter.
 *
 * Supports pinch-to-zoom when `zoomable` is true.
 * Hit testing checks point distance and area containment.
 */
export const NativeGeoFrame = forwardRef<
  NativeGeoFrameHandle,
  NativeGeoFrameProps
>((props, ref) => {
  const {
    chartType: _chartType,
    width = 600,
    height = 400,
    margin = { top: 10, right: 10, bottom: 10, left: 10 },
    Skia,
    zoomable = false,
    zoomExtent = [1, 8],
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
  const zoomRef = useRef<number>(1)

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
        zoomRef.current = 1
        setInternalScene([])
        setInternalScales(null)
      },
      getData() {
        return dataRef.current
      },
      resetZoom() {
        zoomRef.current = 1
      },
    }),
    [],
  )

  // Hit testing for geo scene nodes: points (distance) and areas (containment)
  const findNearestNode = useCallback(
    (scn: any[], px: number, py: number, maxDist: number) => {
      // Check points first (distance-based)
      for (const node of scn) {
        if (node.type === "point") {
          const dx = node.x - px
          const dy = node.y - py
          if (Math.sqrt(dx * dx + dy * dy) <= maxDist) {
            return { node }
          }
        }
      }
      // Check areas (bounding box containment as approximation)
      for (const node of scn) {
        if (node.type === "area" && node.bounds) {
          const [[x0, y0], [x1, y1]] = node.bounds
          if (px >= x0 && px <= x1 && py >= y0 && py <= y1) {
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

  // Pinch-to-zoom handler
  const handlePinch = useCallback(
    (scale: number, _focalX: number, _focalY: number) => {
      const newZoom = Math.max(
        zoomExtent[0],
        Math.min(zoomExtent[1], zoomRef.current * scale),
      )
      zoomRef.current = newZoom
    },
    [zoomExtent],
  )

  const handleDraw = useCallback(
    (ctx: SkiaCanvasContext, cw: number, ch: number) => {
      if (!scales && renderers.length === 0) return

      // Dispatch to renderers
      for (const renderer of renderers) {
        renderer(ctx as any, scene, scales, layout)
      }
    },
    [scales, scene, renderers, layout],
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
      onPinch={zoomable ? handlePinch : undefined}
      enablePinch={zoomable}
      accessibilityLabel={title}
    />
  )
})

NativeGeoFrame.displayName = "NativeGeoFrame"
