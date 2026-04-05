import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface ViolinPlotProps {
  data?: any[]
  categoryAccessor?: string | ((d: any) => string)
  valueAccessor?: string | ((d: any) => number)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  bins?: number
  curve?: string
  showIQR?: boolean
  orientation?: "vertical" | "horizontal"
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

export function buildViolinPlotFrameProps(
  props: Omit<ViolinPlotProps, "Skia">
): Omit<NativeXYFrameProps, "Skia"> & { projection: string; bins: number; curve: string; showIQR: boolean } {
  const isHorizontal = props.orientation === "horizontal"
  return {
    chartType: "violin",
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
    projection: isHorizontal ? "horizontal" : "vertical",
    bins: props.bins ?? 20,
    curve: props.curve ?? "catmullRom",
    showIQR: props.showIQR ?? true,
  }
}

export const ViolinPlot = forwardRef<NativeXYFrameHandle, ViolinPlotProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildViolinPlotFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

ViolinPlot.displayName = "ViolinPlot"
