import { forwardRef } from "react"
import { NativeNetworkFrame } from "../../frames/NativeNetworkFrame"
import type {
  NativeNetworkFrameHandle,
  NativeNetworkFrameProps,
} from "../../frames/NativeNetworkFrame"

export interface SankeyDiagramProps {
  edges?: any[]
  nodes?: any[]
  valueAccessor?: string | ((d: any) => number)
  nodeIdAccessor?: string | ((d: any) => string)
  sourceAccessor?: string | ((d: any) => string)
  targetAccessor?: string | ((d: any) => string)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  edgeColorBy?: "source" | "target" | "gradient" | ((d: any) => string)
  orientation?: "horizontal" | "vertical"
  nodeAlign?: "left" | "right" | "center" | "justify"
  nodeWidth?: number
  nodePaddingRatio?: number
  nodeLabel?: string | ((d: any) => string)
  showLabels?: boolean
  edgeOpacity?: number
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
 * Transform SankeyDiagram user props into NativeNetworkFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildSankeyDiagramFrameProps(
  props: Omit<SankeyDiagramProps, "Skia">,
): Omit<NativeNetworkFrameProps, "Skia"> {
  return {
    chartType: "sankey",
    nodes: props.nodes,
    edges: props.edges,
    nodeIDAccessor: props.nodeIdAccessor ?? "id",
    sourceAccessor: props.sourceAccessor ?? "source",
    targetAccessor: props.targetAccessor ?? "target",
    colorBy: props.colorBy,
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

export const SankeyDiagram = forwardRef<
  NativeNetworkFrameHandle,
  SankeyDiagramProps
>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildSankeyDiagramFrameProps(rest)
  return <NativeNetworkFrame ref={ref} {...frameProps} Skia={Skia} />
})

SankeyDiagram.displayName = "SankeyDiagram"
