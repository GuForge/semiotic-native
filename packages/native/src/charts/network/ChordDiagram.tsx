import { forwardRef } from "react"
import { NativeNetworkFrame } from "../../frames/NativeNetworkFrame"
import type {
  NativeNetworkFrameHandle,
  NativeNetworkFrameProps,
} from "../../frames/NativeNetworkFrame"

export interface ChordDiagramProps {
  edges?: any[]
  nodes?: any[]
  valueAccessor?: string | ((d: any) => number)
  nodeIDAccessor?: string | ((d: any) => string)
  edgeColorBy?: "source" | "target" | ((d: any) => string)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  padAngle?: number
  groupWidth?: number
  showLabels?: boolean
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
 * Transform ChordDiagram user props into NativeNetworkFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildChordDiagramFrameProps(
  props: Omit<ChordDiagramProps, "Skia">,
): Omit<NativeNetworkFrameProps, "Skia"> {
  return {
    chartType: "chord",
    nodes: props.nodes,
    edges: props.edges,
    nodeIDAccessor: props.nodeIDAccessor ?? "id",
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

export const ChordDiagram = forwardRef<
  NativeNetworkFrameHandle,
  ChordDiagramProps
>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildChordDiagramFrameProps(rest)
  return <NativeNetworkFrame ref={ref} {...frameProps} Skia={Skia} />
})

ChordDiagram.displayName = "ChordDiagram"
