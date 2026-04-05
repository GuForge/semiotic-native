import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface DonutChartProps {
  data?: any[]
  categoryAccessor?: string | ((d: any) => string)
  valueAccessor?: string | ((d: any) => number)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  innerRadius?: number
  startAngle?: number
  width?: number
  height?: number
  margin?: { top: number; right: number; bottom: number; left: number }
  title?: string
  hoverRadius?: number
  onObservation?: (event: any) => void
  onClick?: (datum: any, coords: { x: number; y: number }) => void
  Skia: any
}

export function buildDonutChartFrameProps(
  props: Omit<DonutChartProps, "Skia">
): Omit<NativeXYFrameProps, "Skia"> & { projection: string; innerRadius: number; startAngle: number } {
  return {
    chartType: "donut",
    data: props.data,
    xAccessor: (props.categoryAccessor ?? "category") as any,
    yAccessor: (props.valueAccessor ?? "value") as any,
    colorBy: props.colorBy,
    width: props.width ?? 600,
    height: props.height ?? 400,
    margin: props.margin ?? { top: 20, right: 20, bottom: 20, left: 20 },
    showGrid: false,
    showAxes: false,
    hoverRadius: props.hoverRadius ?? 30,
    title: props.title,
    onObservation: props.onObservation,
    onClick: props.onClick,
    projection: "radial",
    innerRadius: props.innerRadius ?? 60,
    startAngle: props.startAngle ?? 0,
  }
}

export const DonutChart = forwardRef<NativeXYFrameHandle, DonutChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildDonutChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

DonutChart.displayName = "DonutChart"
