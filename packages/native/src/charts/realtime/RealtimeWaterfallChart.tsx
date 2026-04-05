import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle } from "../../frames/NativeXYFrame"
import { buildRealtimeWaterfallChartFrameProps } from "./realtimeWaterfallChartConfig"
import type { RealtimeWaterfallChartProps } from "./realtimeWaterfallChartConfig"

export type { RealtimeWaterfallChartProps }
export { buildRealtimeWaterfallChartFrameProps }

export const RealtimeWaterfallChart = forwardRef<NativeXYFrameHandle, RealtimeWaterfallChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildRealtimeWaterfallChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

RealtimeWaterfallChart.displayName = "RealtimeWaterfallChart"
