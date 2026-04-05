import { forwardRef } from "react"
import { NativeNetworkFrame } from "../../frames/NativeNetworkFrame"
import type {
  NativeNetworkFrameHandle,
  NativeNetworkFrameProps,
} from "../../frames/NativeNetworkFrame"

export interface ForceDirectedGraphProps {
  nodes?: any[]
  edges?: any[]
  nodeIDAccessor?: string | ((d: any) => string)
  sourceAccessor?: string | ((d: any) => string)
  targetAccessor?: string | ((d: any) => string)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  nodeSize?: number | string | ((d: any) => number)
  nodeSizeRange?: [number, number]
  edgeWidth?: number | string | ((d: any) => number)
  edgeColor?: string | ((d: any) => string)
  edgeOpacity?: number
  iterations?: number
  forceStrength?: number
  showLabels?: boolean
  nodeLabel?: string | ((d: any) => string)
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
 * Transform ForceDirectedGraph user props into NativeNetworkFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildForceDirectedGraphFrameProps(
  props: Omit<ForceDirectedGraphProps, "Skia">,
): Omit<NativeNetworkFrameProps, "Skia"> {
  return {
    chartType: "force",
    nodes: props.nodes,
    edges: props.edges,
    nodeIDAccessor: props.nodeIDAccessor ?? "id",
    sourceAccessor: props.sourceAccessor ?? "source",
    targetAccessor: props.targetAccessor ?? "target",
    colorBy: props.colorBy,
    nodeSize: props.nodeSize,
    edgeWidth: props.edgeWidth,
    showLabels: props.showLabels ?? false,
    width: props.width ?? 600,
    height: props.height ?? 400,
    margin: props.margin ?? { top: 20, right: 20, bottom: 20, left: 20 },
    hoverRadius: props.hoverRadius ?? 30,
    title: props.title,
    onObservation: props.onObservation,
    onClick: props.onClick,
  }
}

export const ForceDirectedGraph = forwardRef<
  NativeNetworkFrameHandle,
  ForceDirectedGraphProps
>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildForceDirectedGraphFrameProps(rest)
  return <NativeNetworkFrame ref={ref} {...frameProps} Skia={Skia} />
})

ForceDirectedGraph.displayName = "ForceDirectedGraph"
