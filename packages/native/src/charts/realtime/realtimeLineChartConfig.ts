import type { NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface RealtimeLineChartProps {
  data?: any[]
  timeAccessor?: string | ((d: any) => number)
  valueAccessor?: string | ((d: any) => number)
  lineBy?: string | ((d: any) => string)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  windowSize?: number
  stroke?: string
  strokeWidth?: number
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
 * Transform RealtimeLineChart user props into NativeXYFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildRealtimeLineChartFrameProps(props: Omit<RealtimeLineChartProps, "Skia">): Omit<NativeXYFrameProps, "Skia"> {
  return {
    chartType: "line",
    data: props.data,
    xAccessor: props.timeAccessor ?? "time",
    yAccessor: props.valueAccessor ?? "value",
    lineBy: props.lineBy,
    colorBy: props.colorBy,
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
