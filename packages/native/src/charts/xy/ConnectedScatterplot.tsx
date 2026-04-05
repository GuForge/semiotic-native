import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface ConnectedScatterplotProps {
  data?: any[]
  xAccessor?: string | ((d: any) => number)
  yAccessor?: string | ((d: any) => number)
  orderAccessor?: string | ((d: any) => number)
  colorBy?: string | ((d: any) => string)
  pointRadius?: number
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
 * Transform ConnectedScatterplot user props into NativeXYFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildConnectedScatterplotFrameProps(props: Omit<ConnectedScatterplotProps, "Skia">): Omit<NativeXYFrameProps, "Skia"> & { orderAccessor?: string | ((d: any) => number); pointRadius: number } {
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
    orderAccessor: props.orderAccessor,
    pointRadius: props.pointRadius ?? 4,
  }
}

export const ConnectedScatterplot = forwardRef<NativeXYFrameHandle, ConnectedScatterplotProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildConnectedScatterplotFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

ConnectedScatterplot.displayName = "ConnectedScatterplot"
