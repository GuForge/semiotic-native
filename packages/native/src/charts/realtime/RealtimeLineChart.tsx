import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle } from "../../frames/NativeXYFrame"
import { buildRealtimeLineChartFrameProps } from "./realtimeLineChartConfig"
import type { RealtimeLineChartProps } from "./realtimeLineChartConfig"

export type { RealtimeLineChartProps }
export { buildRealtimeLineChartFrameProps }

export const RealtimeLineChart = forwardRef<NativeXYFrameHandle, RealtimeLineChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildRealtimeLineChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

RealtimeLineChart.displayName = "RealtimeLineChart"
