import type { NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface LineChartProps {
  data?: any[]
  xAccessor?: string | ((d: any) => number)
  yAccessor?: string | ((d: any) => number)
  lineBy?: string | ((d: any) => string)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  width?: number
  height?: number
  margin?: { top: number; right: number; bottom: number; left: number }
  showGrid?: boolean
  showPoints?: boolean
  title?: string
  description?: string
  tooltip?: boolean | ((d: any) => any)
  hoverRadius?: number
  onObservation?: (event: any) => void
  onClick?: (datum: any, coords: { x: number; y: number }) => void
  Skia: any
}

/**
 * Transform LineChart user props into NativeXYFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildLineChartFrameProps(props: Omit<LineChartProps, "Skia">): Omit<NativeXYFrameProps, "Skia"> {
  return {
    chartType: "line",
    data: props.data,
    xAccessor: props.xAccessor ?? "x",
    yAccessor: props.yAccessor ?? "y",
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
