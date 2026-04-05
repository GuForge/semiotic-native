import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle } from "../../frames/NativeXYFrame"
import { buildRealtimeHeatmapFrameProps } from "./realtimeHeatmapConfig"
import type { RealtimeHeatmapProps } from "./realtimeHeatmapConfig"

export type { RealtimeHeatmapProps }
export { buildRealtimeHeatmapFrameProps }

export const RealtimeHeatmap = forwardRef<NativeXYFrameHandle, RealtimeHeatmapProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildRealtimeHeatmapFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

RealtimeHeatmap.displayName = "RealtimeHeatmap"
