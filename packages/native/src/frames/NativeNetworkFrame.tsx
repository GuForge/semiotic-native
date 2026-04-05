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

export interface NativeNetworkFrameProps {
  chartType: string // "force" | "sankey" | "chord" | "tree" | "treemap" | "circlepack" | "orbit"
  width?: number
  height?: number
  margin?: { top: number; right: number; bottom: number; left: number }
  Skia: any
  nodes?: any[]
  edges?: any[]
  data?: any // For hierarchy charts (tree root)
  nodeIDAccessor?: string | ((d: any) => string)
  sourceAccessor?: string | ((d: any) => string)
  targetAccessor?: string | ((d: any) => string)
  colorBy?: string | ((d: any) => string)
  nodeSize?: number | string | ((d: any) => number)
  edgeWidth?: number | string | ((d: any) => number)
  showLabels?: boolean
  hoverRadius?: number
  title?: string
  onObservation?: (event: any) => void
  onClick?: (datum: any, coords: { x: number; y: number }) => void
  renderers?: Array<(ctx: any, nodes: any[], scales: any, layout: any) => void>
  scene?: any[]
  scales?: any
}

export interface NativeNetworkFrameHandle {
  push(datum: any): void
  pushMany(data: any[]): void
  clear(): void
  getData(): any[]
}

/**
 * React Native equivalent of StreamNetworkFrame.
 * Renders network/graph data (force-directed, sankey, chord, tree, treemap,
 * circlepack, orbit) via Skia Canvas using semiotic's canvas renderers
 * through the SkiaCanvasContext adapter.
 */
export const NativeNetworkFrame = forwardRef<
  NativeNetworkFrameHandle,
  NativeNetworkFrameProps
>((props, ref) => {
  const {
    chartType: _chartType,
    width = 600,
    height = 400,
    margin = { top: 20, right: 20, bottom: 20, left: 20 },
    Skia,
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

  // Hit testing for network scene nodes: circles (nodes), rects (treemap/sankey), wedges (chord)
  const findNearestNode = useCallback(
    (scn: any[], px: number, py: number, maxDist: number) => {
      for (const node of scn) {
        if (node.type === "circle" || node.type === "point") {
          const dx = node.x - px
          const dy = node.y - py
          const r = node.radius ?? node.r ?? 0
          if (Math.sqrt(dx * dx + dy * dy) <= Math.max(r, maxDist)) {
            return { node }
          }
        }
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
        if (node.type === "wedge") {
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
      accessibilityLabel={title}
    />
  )
})

NativeNetworkFrame.displayName = "NativeNetworkFrame"
