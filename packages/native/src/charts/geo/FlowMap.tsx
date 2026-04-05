import { forwardRef } from "react"
import { NativeGeoFrame } from "../../frames/NativeGeoFrame"
import type {
  NativeGeoFrameHandle,
  NativeGeoFrameProps,
} from "../../frames/NativeGeoFrame"

export interface FlowMapProps {
  flows?: any[]
  nodes?: any[]
  xAccessor?: string | ((d: any) => number)
  yAccessor?: string | ((d: any) => number)
  nodeIdAccessor?: string
  valueAccessor?: string | ((d: any) => number)
  edgeColorBy?: string | ((d: any) => string)
  edgeOpacity?: number
  edgeWidthRange?: [number, number]
  lineType?: "geo" | "line"
  showParticles?: boolean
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
 * Transform FlowMap user props into NativeGeoFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildFlowMapFrameProps(
  props: Omit<FlowMapProps, "Skia">,
): Omit<NativeGeoFrameProps, "Skia"> {
  return {
    chartType: "flow",
    flows: props.flows,
    points: props.nodes,
    xAccessor: props.xAccessor ?? "lon",
    yAccessor: props.yAccessor ?? "lat",
    projection: props.projection ?? "equalEarth",
    areas: props.areas,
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
    nodeIdAccessor: props.nodeIdAccessor ?? "id",
    valueAccessor: props.valueAccessor ?? "value",
    edgeColorBy: props.edgeColorBy,
    edgeOpacity: props.edgeOpacity ?? 0.6,
    edgeWidthRange: props.edgeWidthRange ?? [1, 8],
    lineType: props.lineType ?? "geo",
    showParticles: props.showParticles ?? false,
  } as Omit<NativeGeoFrameProps, "Skia"> & Record<string, any>
}

export const FlowMap = forwardRef<NativeGeoFrameHandle, FlowMapProps>(
  (props, ref) => {
    const { Skia, ...rest } = props
    const frameProps = buildFlowMapFrameProps(rest)
    return <NativeGeoFrame ref={ref} {...frameProps} Skia={Skia} />
  },
)

FlowMap.displayName = "FlowMap"
