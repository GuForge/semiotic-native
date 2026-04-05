import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface StackedAreaChartProps {
  data?: any[]
  xAccessor?: string | ((d: any) => number)
  yAccessor?: string | ((d: any) => number)
  areaBy: string | ((d: any) => string)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  normalize?: boolean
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
 * Transform StackedAreaChart user props into NativeXYFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildStackedAreaChartFrameProps(props: Omit<StackedAreaChartProps, "Skia">): Omit<NativeXYFrameProps, "Skia"> & { areaBy: string | ((d: any) => string); normalize: boolean } {
  return {
    chartType: "area",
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
    areaBy: props.areaBy,
    normalize: props.normalize ?? false,
  }
}

export const StackedAreaChart = forwardRef<NativeXYFrameHandle, StackedAreaChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildStackedAreaChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

StackedAreaChart.displayName = "StackedAreaChart"
