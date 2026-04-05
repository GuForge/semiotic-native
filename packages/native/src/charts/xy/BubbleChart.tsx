import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface BubbleChartProps {
  data?: any[]
  xAccessor?: string | ((d: any) => number)
  yAccessor?: string | ((d: any) => number)
  colorBy?: string | ((d: any) => string)
  sizeBy: string | ((d: any) => number)
  sizeRange?: [number, number]
  bubbleOpacity?: number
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
 * Transform BubbleChart user props into NativeXYFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildBubbleChartFrameProps(props: Omit<BubbleChartProps, "Skia">): Omit<NativeXYFrameProps, "Skia"> & { sizeBy: string | ((d: any) => number); sizeRange: [number, number]; bubbleOpacity: number } {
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
    sizeBy: props.sizeBy,
    sizeRange: props.sizeRange ?? [5, 40],
    bubbleOpacity: props.bubbleOpacity ?? 0.6,
  }
}

export const BubbleChart = forwardRef<NativeXYFrameHandle, BubbleChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildBubbleChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

BubbleChart.displayName = "BubbleChart"
