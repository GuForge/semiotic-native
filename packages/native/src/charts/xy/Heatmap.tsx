import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface HeatmapProps {
  data?: any[]
  xAccessor?: string | ((d: any) => any)
  yAccessor?: string | ((d: any) => any)
  valueAccessor?: string | ((d: any) => number)
  colorScheme?: string
  showValues?: boolean
  cellBorderColor?: string
  width?: number
  height?: number
  margin?: { top: number; right: number; bottom: number; left: number }
  showGrid?: boolean
  title?: string
  hoverRadius?: number
  onObservation?: (event: any) => void
  onClick?: (datum: any, coords: { x: number; y: number }) => void
  Skia: any
}

/**
 * Transform Heatmap user props into NativeXYFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildHeatmapFrameProps(props: Omit<HeatmapProps, "Skia">): Omit<NativeXYFrameProps, "Skia"> & { valueAccessor: string | ((d: any) => number); colorScheme: string; showValues: boolean } {
  return {
    chartType: "heatmap",
    data: props.data,
    xAccessor: props.xAccessor ?? "x",
    yAccessor: props.yAccessor ?? "y",
    width: props.width ?? 600,
    height: props.height ?? 400,
    margin: props.margin ?? { top: 20, right: 20, bottom: 40, left: 50 },
    showGrid: props.showGrid ?? false,
    showAxes: true,
    hoverRadius: props.hoverRadius ?? 30,
    title: props.title,
    onObservation: props.onObservation,
    onClick: props.onClick,
    valueAccessor: props.valueAccessor ?? "value",
    colorScheme: props.colorScheme ?? "blues",
    showValues: props.showValues ?? false,
  }
}

export const Heatmap = forwardRef<NativeXYFrameHandle, HeatmapProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildHeatmapFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

Heatmap.displayName = "Heatmap"
