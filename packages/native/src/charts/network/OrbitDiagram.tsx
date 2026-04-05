import { forwardRef } from "react"
import { NativeNetworkFrame } from "../../frames/NativeNetworkFrame"
import type {
  NativeNetworkFrameHandle,
  NativeNetworkFrameProps,
} from "../../frames/NativeNetworkFrame"

export interface OrbitDiagramProps {
  data?: any // Root node of the hierarchy
  childrenAccessor?: string | ((d: any) => any[])
  nodeIdAccessor?: string | ((d: any) => string)
  orbitMode?: "flat" | "solar" | "atomic" | number[]
  speed?: number
  revolution?: number
  eccentricity?: number
  orbitSize?: number
  nodeRadius?: number | string | ((d: any) => number)
  showRings?: boolean
  showLabels?: boolean
  animated?: boolean
  colorBy?: string | ((d: any) => string)
  colorByDepth?: boolean
  colorScheme?: string | string[]
  width?: number
  height?: number
  margin?: { top: number; right: number; bottom: number; left: number }
  hoverRadius?: number
  title?: string
  onObservation?: (event: any) => void
  onClick?: (datum: any, coords: { x: number; y: number }) => void
  Skia: any
}

/**
 * Transform OrbitDiagram user props into NativeNetworkFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildOrbitDiagramFrameProps(
  props: Omit<OrbitDiagramProps, "Skia">,
): Omit<NativeNetworkFrameProps, "Skia"> {
  return {
    chartType: "orbit",
    data: props.data,
    nodeIDAccessor: props.nodeIdAccessor ?? "id",
    colorBy: props.colorBy,
    nodeSize: props.nodeRadius,
    showLabels: props.showLabels ?? true,
    width: props.width ?? 600,
    height: props.height ?? 400,
    margin: props.margin ?? { top: 20, right: 20, bottom: 20, left: 20 },
    hoverRadius: props.hoverRadius ?? 30,
    title: props.title,
    onObservation: props.onObservation,
    onClick: props.onClick,
  }
}

export const OrbitDiagram = forwardRef<
  NativeNetworkFrameHandle,
  OrbitDiagramProps
>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildOrbitDiagramFrameProps(rest)
  return <NativeNetworkFrame ref={ref} {...frameProps} Skia={Skia} />
})

OrbitDiagram.displayName = "OrbitDiagram"
