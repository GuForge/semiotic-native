import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle } from "../../frames/NativeXYFrame"
import { buildRealtimeHistogramFrameProps } from "./realtimeHistogramConfig"
import type { RealtimeHistogramProps } from "./realtimeHistogramConfig"

export type { RealtimeHistogramProps }
export { buildRealtimeHistogramFrameProps }

export const RealtimeHistogram = forwardRef<NativeXYFrameHandle, RealtimeHistogramProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildRealtimeHistogramFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

RealtimeHistogram.displayName = "RealtimeHistogram"
