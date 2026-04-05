import { forwardRef } from "react"
import { NativeGeoFrame } from "../../frames/NativeGeoFrame"
import type {
  NativeGeoFrameHandle,
  NativeGeoFrameProps,
} from "../../frames/NativeGeoFrame"

export interface DistanceCartogramProps {
  points?: any[]
  center?: string
  costAccessor?: string | ((d: any) => number)
  strength?: number
  showRings?: boolean | number[]
  costLabel?: string | ((d: any) => string)
  pointRadius?: number
  xAccessor?: string | ((d: any) => number)
  yAccessor?: string | ((d: any) => number)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  projection?: string
  width?: number
  height?: number
  margin?: { top: number; right: number; bottom: number; left: number }
  zoomable?: boolean
  zoomExtent?: [number, number]
  title?: string
  hoverRadius?: number
  onObservation?: (event: any) => void
  onClick?: (datum: any, coords: { x: number; y: number }) => void
  Skia: any
}

/**
 * Transform DistanceCartogram user props into NativeGeoFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildDistanceCartogramFrameProps(
  props: Omit<DistanceCartogramProps, "Skia">,
): Omit<NativeGeoFrameProps, "Skia"> {
  return {
    chartType: "distance-cartogram",
    points: props.points,
    xAccessor: props.xAccessor ?? "lon",
    yAccessor: props.yAccessor ?? "lat",
    colorBy: props.colorBy,
    projection: props.projection ?? "equalEarth",
    width: props.width ?? 600,
    height: props.height ?? 400,
    margin: props.margin ?? { top: 10, right: 10, bottom: 10, left: 10 },
    zoomable: props.zoomable ?? false,
    zoomExtent: props.zoomExtent ?? [1, 8],
    hoverRadius: props.hoverRadius ?? 30,
    title: props.title,
    onObservation: props.onObservation,
    onClick: props.onClick,
    // HOC-specific props stored for pipeline consumption
    center: props.center,
    costAccessor: props.costAccessor ?? "cost",
    strength: props.strength ?? 0.5,
    showRings: props.showRings ?? true,
    costLabel: props.costLabel,
    pointRadius: props.pointRadius ?? 5,
    colorScheme: props.colorScheme,
  } as Omit<NativeGeoFrameProps, "Skia"> & Record<string, any>
}

export const DistanceCartogram = forwardRef<
  NativeGeoFrameHandle,
  DistanceCartogramProps
>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildDistanceCartogramFrameProps(rest)
  return <NativeGeoFrame ref={ref} {...frameProps} Skia={Skia} />
})

DistanceCartogram.displayName = "DistanceCartogram"
