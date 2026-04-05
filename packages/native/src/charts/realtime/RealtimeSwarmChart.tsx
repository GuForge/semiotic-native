import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle } from "../../frames/NativeXYFrame"
import { buildRealtimeSwarmChartFrameProps } from "./realtimeSwarmChartConfig"
import type { RealtimeSwarmChartProps } from "./realtimeSwarmChartConfig"

export type { RealtimeSwarmChartProps }
export { buildRealtimeSwarmChartFrameProps }

export const RealtimeSwarmChart = forwardRef<NativeXYFrameHandle, RealtimeSwarmChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildRealtimeSwarmChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

RealtimeSwarmChart.displayName = "RealtimeSwarmChart"
