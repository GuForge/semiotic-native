import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface HistogramProps {
  data?: any[]
  categoryAccessor?: string | ((d: any) => string)
  valueAccessor?: string | ((d: any) => number)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  bins?: number
  relative?: boolean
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

export function buildHistogramFrameProps(
  props: Omit<HistogramProps, "Skia">
): Omit<NativeXYFrameProps, "Skia"> & { projection: string; bins: number; relative: boolean } {
  return {
    chartType: "histogram",
    data: props.data,
    xAccessor: (props.categoryAccessor ?? "category") as any,
    yAccessor: (props.valueAccessor ?? "value") as any,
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
    projection: "horizontal",
    bins: props.bins ?? 25,
    relative: props.relative ?? false,
  }
}

export const Histogram = forwardRef<NativeXYFrameHandle, HistogramProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildHistogramFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

Histogram.displayName = "Histogram"
