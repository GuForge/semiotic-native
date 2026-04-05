// @semiotic/native — React Native chart components powered by Semiotic and Skia
export const VERSION = "0.1.0"

// Adapter
export { SkiaCanvasContext } from "./adapter/SkiaCanvasContext"
export { parseCSSColor } from "./adapter/cssColorParser"
export type { RGBA } from "./adapter/cssColorParser"
export { parseCSSFont } from "./adapter/cssFontParser"
export type { ParsedFont } from "./adapter/cssFontParser"
export { SkiaGradientAdapter } from "./adapter/SkiaGradientAdapter"

// Frames
export { NativeFrame } from "./frames/NativeFrame"
export type { NativeFrameProps } from "./frames/NativeFrame"
export { NativeXYFrame } from "./frames/NativeXYFrame"
export type { NativeXYFrameProps, NativeXYFrameHandle } from "./frames/NativeXYFrame"
export { NativeOrdinalFrame } from "./frames/NativeOrdinalFrame"
export type { NativeOrdinalFrameProps, NativeOrdinalFrameHandle } from "./frames/NativeOrdinalFrame"
export { useGestureHandlers } from "./frames/useGestureHandlers"
export type { GestureCallbacks } from "./frames/useGestureHandlers"

// Overlay
export { drawAxis, computeAxisTicks } from "./overlay/drawAxis"
export type { AxisConfig, AxisTick } from "./overlay/drawAxis"
export { drawGrid } from "./overlay/drawGrid"
export type { GridConfig } from "./overlay/drawGrid"

// Charts — XY
export { LineChart, buildLineChartFrameProps } from "./charts/xy/LineChart"
export type { LineChartProps } from "./charts/xy/lineChartConfig"
export { Scatterplot, buildScatterplotFrameProps } from "./charts/xy/Scatterplot"
export type { ScatterplotProps } from "./charts/xy/Scatterplot"

// Charts — Ordinal
export { BarChart, buildBarChartFrameProps } from "./charts/ordinal/BarChart"
export type { BarChartProps } from "./charts/ordinal/BarChart"
