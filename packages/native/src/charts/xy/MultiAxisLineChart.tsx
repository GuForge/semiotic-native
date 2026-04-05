import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface MultiAxisSeries {
  yAccessor: string | ((d: any) => number)
  label?: string
  color?: string
  format?: (v: number) => string
  extent?: [number, number]
}

export interface MultiAxisLineChartProps {
  data?: any[]
  xAccessor?: string | ((d: any) => number)
  series: MultiAxisSeries[]
  colorScheme?: string | string[]
  curve?: string
  lineWidth?: number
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
 * Transform MultiAxisLineChart user props into NativeXYFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildMultiAxisLineChartFrameProps(props: Omit<MultiAxisLineChartProps, "Skia">): Omit<NativeXYFrameProps, "Skia"> & { series: MultiAxisSeries[]; curve: string; lineWidth: number } {
  return {
    chartType: "line",
    data: props.data,
    xAccessor: props.xAccessor ?? "x",
    yAccessor: props.series[0]?.yAccessor ?? "y",
    width: props.width ?? 600,
    height: props.height ?? 400,
    margin: props.margin ?? { top: 20, right: 60, bottom: 40, left: 60 },
    showGrid: props.showGrid ?? false,
    showAxes: true,
    hoverRadius: props.hoverRadius ?? 30,
    title: props.title,
    onObservation: props.onObservation,
    onClick: props.onClick,
    series: props.series,
    curve: props.curve ?? "monotoneX",
    lineWidth: props.lineWidth ?? 2,
  }
}

export const MultiAxisLineChart = forwardRef<NativeXYFrameHandle, MultiAxisLineChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildMultiAxisLineChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

MultiAxisLineChart.displayName = "MultiAxisLineChart"
