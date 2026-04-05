import { forwardRef } from "react"
import { NativeGeoFrame } from "../../frames/NativeGeoFrame"
import type {
  NativeGeoFrameHandle,
  NativeGeoFrameProps,
} from "../../frames/NativeGeoFrame"

export interface ProportionalSymbolMapProps {
  points?: any[]
  xAccessor?: string | ((d: any) => number)
  yAccessor?: string | ((d: any) => number)
  sizeBy?: string | ((d: any) => number)
  sizeRange?: [number, number]
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  areas?: any[]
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
 * Transform ProportionalSymbolMap user props into NativeGeoFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildProportionalSymbolMapFrameProps(
  props: Omit<ProportionalSymbolMapProps, "Skia">,
): Omit<NativeGeoFrameProps, "Skia"> {
  return {
    chartType: "proportional-symbol",
    points: props.points,
    areas: props.areas,
    xAccessor: props.xAccessor ?? "lon",
    yAccessor: props.yAccessor ?? "lat",
    sizeBy: props.sizeBy,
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
    sizeRange: props.sizeRange ?? [3, 30],
    colorScheme: props.colorScheme,
  } as Omit<NativeGeoFrameProps, "Skia"> & Record<string, any>
}

export const ProportionalSymbolMap = forwardRef<
  NativeGeoFrameHandle,
  ProportionalSymbolMapProps
>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildProportionalSymbolMapFrameProps(rest)
  return <NativeGeoFrame ref={ref} {...frameProps} Skia={Skia} />
})

ProportionalSymbolMap.displayName = "ProportionalSymbolMap"
