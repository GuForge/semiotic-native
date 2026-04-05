import type { NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface RealtimeSwarmChartProps {
  data?: any[]
  timeAccessor?: string | ((d: any) => number)
  valueAccessor?: string | ((d: any) => number)
  categoryAccessor?: string | ((d: any) => string)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  radius?: number
  opacity?: number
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
 * Transform RealtimeSwarmChart user props into NativeXYFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildRealtimeSwarmChartFrameProps(props: Omit<RealtimeSwarmChartProps, "Skia">): Omit<NativeXYFrameProps, "Skia"> {
  return {
    chartType: "scatter",
    data: props.data,
    xAccessor: props.timeAccessor ?? "time",
    yAccessor: props.valueAccessor ?? "value",
    colorBy: props.colorBy,
    pointRadius: props.radius ?? 5,
    pointOpacity: props.opacity ?? 0.8,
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
