import type { NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface RealtimeHeatmapProps {
  data?: any[]
  timeAccessor?: string | ((d: any) => number)
  valueAccessor?: string | ((d: any) => number)
  heatmapXBins?: number
  heatmapYBins?: number
  aggregation?: string
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  width?: number
  height?: number
  margin?: { top: number; right: number; bottom: number; left: number }
  showGrid?: boolean
  title?: string
  description?: string
  tooltip?: boolean | ((d: any) => any)
  hoverRadius?: number
  onObservation?: (event: any) => void
  onClick?: (datum: any, coords: { x: number; y: number }) => void
  Skia: any
}

/**
 * Transform RealtimeHeatmap user props into NativeXYFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildRealtimeHeatmapFrameProps(props: Omit<RealtimeHeatmapProps, "Skia">): Omit<NativeXYFrameProps, "Skia"> {
  return {
    chartType: "heatmap",
    data: props.data,
    xAccessor: props.timeAccessor ?? "time",
    yAccessor: props.valueAccessor ?? "value",
    colorBy: props.colorBy,
    colorScheme: props.colorScheme ?? "blues",
    width: props.width ?? 600,
    height: props.height ?? 400,
    margin: props.margin ?? { top: 20, right: 20, bottom: 40, left: 50 },
    showGrid: props.showGrid ?? false,
    showAxes: true,
    hoverRadius: props.hoverRadius ?? 30,
    title: props.title,
    onObservation: props.onObservation,
    onClick: props.onClick,
  }
}
