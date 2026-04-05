import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface SwarmPlotProps {
  data?: any[]
  categoryAccessor?: string | ((d: any) => string)
  valueAccessor?: string | ((d: any) => number)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  sizeBy?: string | ((d: any) => number)
  pointRadius?: number
  pointOpacity?: number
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

export function buildSwarmPlotFrameProps(
  props: Omit<SwarmPlotProps, "Skia">
): Omit<NativeXYFrameProps, "Skia"> & { projection: string; pointRadius: number; pointOpacity: number; sizeBy?: string | ((d: any) => number) } {
  const isHorizontal = props.orientation === "horizontal"
  return {
    chartType: "swarm",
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
    pointRadius: props.pointRadius ?? 5,
    pointOpacity: props.pointOpacity ?? 0.8,
    sizeBy: props.sizeBy,
  }
}

export const SwarmPlot = forwardRef<NativeXYFrameHandle, SwarmPlotProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildSwarmPlotFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

SwarmPlot.displayName = "SwarmPlot"
