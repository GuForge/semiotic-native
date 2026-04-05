import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface QuadrantConfig {
  topRight: { label: string; color: string; opacity?: number }
  topLeft: { label: string; color: string; opacity?: number }
  bottomRight: { label: string; color: string; opacity?: number }
  bottomLeft: { label: string; color: string; opacity?: number }
}

export interface QuadrantChartProps {
  data?: any[]
  xAccessor?: string | ((d: any) => number)
  yAccessor?: string | ((d: any) => number)
  colorBy?: string | ((d: any) => string)
  sizeBy?: string | ((d: any) => number)
  pointRadius?: number
  quadrants: QuadrantConfig
  xCenter?: number
  yCenter?: number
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
 * Transform QuadrantChart user props into NativeXYFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildQuadrantChartFrameProps(props: Omit<QuadrantChartProps, "Skia">): Omit<NativeXYFrameProps, "Skia"> & { quadrants: QuadrantConfig; xCenter?: number; yCenter?: number } {
  return {
    chartType: "scatter",
    data: props.data,
    xAccessor: props.xAccessor ?? "x",
    yAccessor: props.yAccessor ?? "y",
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
    quadrants: props.quadrants,
    xCenter: props.xCenter,
    yCenter: props.yCenter,
  }
}

export const QuadrantChart = forwardRef<NativeXYFrameHandle, QuadrantChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildQuadrantChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

QuadrantChart.displayName = "QuadrantChart"
