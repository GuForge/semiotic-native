import { forwardRef } from "react"
import { NativeGeoFrame } from "../../frames/NativeGeoFrame"
import type {
  NativeGeoFrameHandle,
  NativeGeoFrameProps,
} from "../../frames/NativeGeoFrame"

export interface ChoroplethMapProps {
  areas?: any[] | "world-110m"
  valueAccessor?: string | ((d: any) => number)
  colorScheme?: string | string[]
  areaOpacity?: number
  projection?: string
  graticule?: boolean
  tooltip?: boolean | ((d: any) => any)
  showLegend?: boolean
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
 * Transform ChoroplethMap user props into NativeGeoFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildChoroplethMapFrameProps(
  props: Omit<ChoroplethMapProps, "Skia">,
): Omit<NativeGeoFrameProps, "Skia"> {
  return {
    chartType: "choropleth",
    areas: props.areas === "world-110m" ? [] : props.areas,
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
    valueAccessor: props.valueAccessor as any,
    colorScheme: props.colorScheme as any,
    areaOpacity: props.areaOpacity ?? 1,
    graticule: props.graticule,
  } as Omit<NativeGeoFrameProps, "Skia"> & Record<string, any>
}

export const ChoroplethMap = forwardRef<
  NativeGeoFrameHandle,
  ChoroplethMapProps
>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildChoroplethMapFrameProps(rest)
  return <NativeGeoFrame ref={ref} {...frameProps} Skia={Skia} />
})

ChoroplethMap.displayName = "ChoroplethMap"
