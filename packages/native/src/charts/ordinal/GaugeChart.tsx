import { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface GaugeThreshold {
  value: number
  color: string
  label?: string
}

export interface GaugeChartProps {
  value: number
  min?: number
  max?: number
  thresholds?: GaugeThreshold[]
  arcWidth?: number
  sweep?: number
  showNeedle?: boolean
  needleColor?: string
  valueFormat?: string | ((v: number) => string)
  showScaleLabels?: boolean
  backgroundColor?: string
  colorScheme?: string | string[]
  width?: number
  height?: number
  margin?: { top: number; right: number; bottom: number; left: number }
  title?: string
  hoverRadius?: number
  onObservation?: (event: any) => void
  onClick?: (datum: any, coords: { x: number; y: number }) => void
  Skia: any
}

/**
 * Transform GaugeChart props into frame props.
 * Converts value/min/max/thresholds into a data array for radial rendering.
 */
export function buildGaugeChartFrameProps(
  props: Omit<GaugeChartProps, "Skia">
): Omit<NativeXYFrameProps, "Skia"> & {
  projection: string
  gaugeValue: number
  gaugeMin: number
  gaugeMax: number
  thresholds: GaugeThreshold[]
  arcWidth: number
  sweep: number
  showNeedle: boolean
  needleColor?: string
  showScaleLabels: boolean
  backgroundColor?: string
} {
  const min = props.min ?? 0
  const max = props.max ?? 100
  const thresholds = props.thresholds ?? [
    { value: max, color: "#4caf50" },
  ]

  // Build data array from thresholds for radial rendering
  const sortedThresholds = [...thresholds].sort((a, b) => a.value - b.value)
  const data = sortedThresholds.map((t) => ({
    category: t.label ?? `zone-${t.value}`,
    value: t.value,
    color: t.color,
  }))

  return {
    chartType: "pie",
    data,
    xAccessor: "category" as any,
    yAccessor: "value" as any,
    width: props.width ?? 600,
    height: props.height ?? 400,
    margin: props.margin ?? { top: 20, right: 20, bottom: 20, left: 20 },
    showGrid: false,
    showAxes: false,
    hoverRadius: props.hoverRadius ?? 30,
    title: props.title,
    onObservation: props.onObservation,
    onClick: props.onClick,
    projection: "radial",
    gaugeValue: props.value,
    gaugeMin: min,
    gaugeMax: max,
    thresholds: sortedThresholds,
    arcWidth: props.arcWidth ?? 0.3,
    sweep: props.sweep ?? 240,
    showNeedle: props.showNeedle ?? true,
    needleColor: props.needleColor,
    showScaleLabels: props.showScaleLabels ?? true,
    backgroundColor: props.backgroundColor,
  }
}

export const GaugeChart = forwardRef<NativeXYFrameHandle, GaugeChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildGaugeChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

GaugeChart.displayName = "GaugeChart"
