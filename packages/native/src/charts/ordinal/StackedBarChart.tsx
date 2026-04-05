import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface StackedBarChartProps {
  data?: any[]
  categoryAccessor?: string | ((d: any) => string)
  valueAccessor?: string | ((d: any) => number)
  stackBy: string | ((d: any) => string)
  normalize?: boolean
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  orientation?: "vertical" | "horizontal"
  barPadding?: number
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
 * Transform StackedBarChart user props into NativeXYFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildStackedBarChartFrameProps(
  props: Omit<StackedBarChartProps, "Skia">
): Omit<NativeXYFrameProps, "Skia"> & { stackBy: string | ((d: any) => string); normalize: boolean; barPadding: number; projection: string } {
  const isHorizontal = props.orientation === "horizontal"
  return {
    chartType: "bar",
    data: props.data,
    xAccessor: (isHorizontal ? (props.valueAccessor ?? "value") : (props.categoryAccessor ?? "category")) as any,
    yAccessor: (isHorizontal ? (props.categoryAccessor ?? "category") : (props.valueAccessor ?? "value")) as any,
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
    stackBy: props.stackBy,
    normalize: props.normalize ?? false,
    barPadding: props.barPadding ?? 40,
    projection: isHorizontal ? "horizontal" : "vertical",
  }
}

export const StackedBarChart = forwardRef<NativeXYFrameHandle, StackedBarChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildStackedBarChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

StackedBarChart.displayName = "StackedBarChart"
