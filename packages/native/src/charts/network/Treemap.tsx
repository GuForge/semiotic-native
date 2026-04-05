import { forwardRef } from "react"
import { NativeNetworkFrame } from "../../frames/NativeNetworkFrame"
import type {
  NativeNetworkFrameHandle,
  NativeNetworkFrameProps,
} from "../../frames/NativeNetworkFrame"

export interface TreemapProps {
  data?: any // Root node of the hierarchy
  childrenAccessor?: string | ((d: any) => any[])
  valueAccessor?: string | ((d: any) => number)
  colorBy?: string | ((d: any) => string)
  colorByDepth?: boolean
  colorScheme?: string | string[]
  showLabels?: boolean
  labelMode?: "fit" | "always" | "never"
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
 * Transform Treemap user props into NativeNetworkFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildTreemapFrameProps(
  props: Omit<TreemapProps, "Skia">,
): Omit<NativeNetworkFrameProps, "Skia"> {
  return {
    chartType: "treemap",
    data: props.data,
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

export const Treemap = forwardRef<NativeNetworkFrameHandle, TreemapProps>(
  (props, ref) => {
    const { Skia, ...rest } = props
    const frameProps = buildTreemapFrameProps(rest)
    return <NativeNetworkFrame ref={ref} {...frameProps} Skia={Skia} />
  },
)

Treemap.displayName = "Treemap"
