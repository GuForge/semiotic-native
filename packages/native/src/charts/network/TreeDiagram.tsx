import { forwardRef } from "react"
import { NativeNetworkFrame } from "../../frames/NativeNetworkFrame"
import type {
  NativeNetworkFrameHandle,
  NativeNetworkFrameProps,
} from "../../frames/NativeNetworkFrame"

export interface TreeDiagramProps {
  data?: any // Root node of the tree
  layout?: "tree" | "cluster" | "radial"
  orientation?: "vertical" | "horizontal"
  childrenAccessor?: string | ((d: any) => any[])
  colorBy?: string | ((d: any) => string)
  colorByDepth?: boolean
  colorScheme?: string | string[]
  edgeStyle?: "curve" | "straight" | "step"
  nodeSize?: number | string | ((d: any) => number)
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
 * Transform TreeDiagram user props into NativeNetworkFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildTreeDiagramFrameProps(
  props: Omit<TreeDiagramProps, "Skia">,
): Omit<NativeNetworkFrameProps, "Skia"> {
  return {
    chartType: "tree",
    data: props.data,
    colorBy: props.colorBy,
    nodeSize: props.nodeSize,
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

export const TreeDiagram = forwardRef<
  NativeNetworkFrameHandle,
  TreeDiagramProps
>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildTreeDiagramFrameProps(rest)
  return <NativeNetworkFrame ref={ref} {...frameProps} Skia={Skia} />
})

TreeDiagram.displayName = "TreeDiagram"
