import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface LikertChartProps {
  data?: any[]
  categoryAccessor?: string | ((d: any) => string)
  valueAccessor?: string | ((d: any) => number)
  levelAccessor?: string | ((d: any) => string)
  countAccessor?: string | ((d: any) => number)
  levels: string[]
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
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

export function buildLikertChartFrameProps(
  props: Omit<LikertChartProps, "Skia">
): Omit<NativeXYFrameProps, "Skia"> & { projection: string; levels: string[]; levelAccessor?: string | ((d: any) => string); countAccessor?: string | ((d: any) => number) } {
  const isVertical = props.orientation === "vertical"
  return {
    chartType: "bar",
    data: props.data,
    xAccessor: (props.categoryAccessor ?? "question") as any,
    yAccessor: (props.valueAccessor ?? "score") as any,
    colorBy: props.colorBy,
    width: props.width ?? 600,
    height: props.height ?? 400,
    margin: props.margin ?? { top: 20, right: 20, bottom: 40, left: 120 },
    showGrid: props.showGrid ?? false,
    showAxes: true,
    hoverRadius: props.hoverRadius ?? 30,
    title: props.title,
    onObservation: props.onObservation,
    onClick: props.onClick,
    projection: isVertical ? "vertical" : "horizontal",
    levels: props.levels,
    levelAccessor: props.levelAccessor,
    countAccessor: props.countAccessor,
  }
}

export const LikertChart = forwardRef<NativeXYFrameHandle, LikertChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildLikertChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

LikertChart.displayName = "LikertChart"
