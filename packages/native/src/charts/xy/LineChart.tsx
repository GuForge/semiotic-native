import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle } from "../../frames/NativeXYFrame"
import { buildLineChartFrameProps } from "./lineChartConfig"
import type { LineChartProps } from "./lineChartConfig"

export type { LineChartProps }
export { buildLineChartFrameProps }

export const LineChart = forwardRef<NativeXYFrameHandle, LineChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildLineChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

LineChart.displayName = "LineChart"
