import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface AreaChartProps {
  data?: any[]
  xAccessor?: string | ((d: any) => number)
  yAccessor?: string | ((d: any) => number)
  lineBy?: string | ((d: any) => string)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  areaOpacity?: number
  showLine?: boolean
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
 * Transform AreaChart user props into NativeXYFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildAreaChartFrameProps(props: Omit<AreaChartProps, "Skia">): Omit<NativeXYFrameProps, "Skia"> & { areaOpacity: number; showLine: boolean } {
  return {
    chartType: "area",
    data: props.data,
    xAccessor: props.xAccessor ?? "x",
    yAccessor: props.yAccessor ?? "y",
    lineBy: props.lineBy,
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
    areaOpacity: props.areaOpacity ?? 0.7,
    showLine: props.showLine ?? true,
  }
}

export const AreaChart = forwardRef<NativeXYFrameHandle, AreaChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildAreaChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

AreaChart.displayName = "AreaChart"
