import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface SwimlaneChartProps {
  data?: any[]
  categoryAccessor?: string | ((d: any) => string)
  subcategoryAccessor: string | ((d: any) => string)
  valueAccessor?: string | ((d: any) => number)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  barPadding?: number
  orientation?: "horizontal" | "vertical"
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

export function buildSwimlaneChartFrameProps(
  props: Omit<SwimlaneChartProps, "Skia">
): Omit<NativeXYFrameProps, "Skia"> & { projection: string; subcategoryAccessor: string | ((d: any) => string); barPadding: number } {
  const isVertical = props.orientation === "vertical"
  return {
    chartType: "swimlane",
    data: props.data,
    xAccessor: (props.categoryAccessor ?? "category") as any,
    yAccessor: (props.valueAccessor ?? "value") as any,
    colorBy: props.colorBy ?? (props.subcategoryAccessor as any),
    width: props.width ?? 600,
    height: props.height ?? 400,
    margin: props.margin ?? { top: 20, right: 20, bottom: 40, left: 50 },
    showGrid: props.showGrid ?? false,
    showAxes: true,
    hoverRadius: props.hoverRadius ?? 30,
    title: props.title,
    onObservation: props.onObservation,
    onClick: props.onClick,
    projection: isVertical ? "vertical" : "horizontal",
    subcategoryAccessor: props.subcategoryAccessor,
    barPadding: props.barPadding ?? 40,
  }
}

export const SwimlaneChart = forwardRef<NativeXYFrameHandle, SwimlaneChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildSwimlaneChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

SwimlaneChart.displayName = "SwimlaneChart"
