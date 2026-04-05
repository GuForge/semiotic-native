import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface FunnelChartProps {
  data?: any[]
  stepAccessor?: string | ((d: any) => string)
  valueAccessor?: string | ((d: any) => number)
  categoryAccessor?: string | ((d: any) => string)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  connectorOpacity?: number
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

export function buildFunnelChartFrameProps(
  props: Omit<FunnelChartProps, "Skia">
): Omit<NativeXYFrameProps, "Skia"> & { projection: string; connectorOpacity: number } {
  const isVertical = props.orientation === "vertical"
  return {
    chartType: "funnel",
    data: props.data,
    xAccessor: (props.stepAccessor ?? "step") as any,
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
    projection: isVertical ? "vertical" : "horizontal",
    connectorOpacity: props.connectorOpacity ?? 0.3,
  }
}

export const FunnelChart = forwardRef<NativeXYFrameHandle, FunnelChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildFunnelChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

FunnelChart.displayName = "FunnelChart"
