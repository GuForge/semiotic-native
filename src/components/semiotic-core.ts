// semiotic/core — platform-agnostic modules for @semiotic/native and other consumers

// ── Scene graph types ─────────────────────────────────────────────────
export type {
  SceneNode,
  LineSceneNode,
  AreaSceneNode,
  PointSceneNode,
  RectSceneNode,
  HeatcellSceneNode,
  CandlestickSceneNode,
  Style,
  StreamScales,
  StreamLayout,
  StreamChartType,
  CurveType,
  DecayConfig,
  PulseConfig,
  TransitionConfig,
  StalenessConfig,
} from "./stream/types"

// ── Scene graph builders ──────────────────────────────────────────────
export {
  buildLineNode,
  buildAreaNode,
  buildPointNode,
  buildRectNode,
  buildHeatcellNode,
  buildStackedAreaNodes,
  createSceneGraph,
  updateSceneGraph,
} from "./stream/SceneGraph"
export type { SceneGraphData, StackedTops } from "./stream/SceneGraph"

// ── Pipeline ──────────────────────────────────────────────────────────
export { PipelineStore } from "./stream/PipelineStore"
export type { PipelineConfig } from "./stream/PipelineStore"

// ── Data structures ───────────────────────────────────────────────────
export { RingBuffer } from "./realtime/RingBuffer"
export { IncrementalExtent } from "./realtime/IncrementalExtent"

// ── Hit testing (math-only) ───────────────────────────────────────────
export { findNearestNode, findAllNodesAtX, findNearestIndex } from "./stream/CanvasHitTester"
export type { HitResult } from "./stream/CanvasHitTester"

// ── Canvas renderers ──────────────────────────────────────────────────
export type { StreamRendererFn } from "./stream/renderers/types"
export { lineCanvasRenderer } from "./stream/renderers/lineCanvasRenderer"
export { areaCanvasRenderer } from "./stream/renderers/areaCanvasRenderer"
export { pointCanvasRenderer } from "./stream/renderers/pointCanvasRenderer"
export { barCanvasRenderer } from "./stream/renderers/barCanvasRenderer"
export { heatmapCanvasRenderer } from "./stream/renderers/heatmapCanvasRenderer"
export { swarmCanvasRenderer } from "./stream/renderers/swarmCanvasRenderer"
export { waterfallCanvasRenderer } from "./stream/renderers/waterfallCanvasRenderer"
export { candlestickCanvasRenderer } from "./stream/renderers/candlestickCanvasRenderer"
export { wedgeCanvasRenderer } from "./stream/renderers/wedgeCanvasRenderer"
export { boxplotCanvasRenderer } from "./stream/renderers/boxplotCanvasRenderer"
export { violinCanvasRenderer } from "./stream/renderers/violinCanvasRenderer"
export { barFunnelHatchRenderer, barFunnelLabelRenderer } from "./stream/renderers/barFunnelCanvasRenderer"
export { trapezoidCanvasRenderer } from "./stream/renderers/trapezoidCanvasRenderer"
export { connectorCanvasRenderer } from "./stream/renderers/connectorCanvasRenderer"
export { networkCircleRenderer } from "./stream/renderers/networkCircleRenderer"
export { networkEdgeRenderer } from "./stream/renderers/networkEdgeRenderer"
export { networkArcRenderer } from "./stream/renderers/networkArcRenderer"
export { networkRectRenderer } from "./stream/renderers/networkRectRenderer"
export { renderNetworkParticles, spawnNetworkParticles } from "./stream/renderers/networkParticleRenderer"
export { geoCanvasRenderer } from "./stream/renderers/geoCanvasRenderer"

// ── Shared HOC hooks ──────────────────────────────────────────────────
export {
  useColorScale,
  useChartSelection,
  useChartLegendAndMargin,
  useChartMode,
  useLegendInteraction,
  DEFAULT_COLOR,
  getCrosshairProps,
} from "./charts/shared/hooks"
export type { LegendInteractionMode } from "./charts/shared/hooks"

export { getColor } from "./charts/shared/colorUtils"
export { normalizeTooltip } from "./Tooltip/Tooltip"
export { buildDefaultTooltip, accessorName } from "./charts/shared/tooltipUtils"
export { wrapStyleWithSelection } from "./charts/shared/selectionUtils"
export { validateArrayData } from "./charts/shared/validateChartData"
export { SafeRender, warnMissingField, renderEmptyState, renderLoadingState } from "./charts/shared/withChartWrapper"

// ── Shared types ──────────────────────────────────────────────────────
export type { BaseChartProps, AxisConfig, ChartAccessor } from "./charts/shared/types"

// ── Coordinated views ─────────────────────────────────────────────────
export { LinkedCharts } from "./LinkedCharts"
export { CategoryColorProvider, useCategoryColors } from "./CategoryColors"

// ── Ordinal types ─────────────────────────────────────────────────────
export type {
  OrdinalChartType,
  OrdinalScales,
  WedgeSceneNode,
  BoxplotSceneNode,
  DistributionStats,
  ViolinSceneNode,
  ConnectorSceneNode,
  TrapezoidSceneNode,
  OrdinalSceneNode,
  OrdinalColumn,
  OrdinalPipelineConfig,
  StreamOrdinalFrameProps,
  StreamOrdinalFrameHandle,
  OrdinalLayout,
  OrdinalRendererFn,
} from "./stream/ordinalTypes"

// ── Ordinal pipeline ──────────────────────────────────────────────────
export { OrdinalPipelineStore } from "./stream/OrdinalPipelineStore"

// ── Ordinal scene builders ────────────────────────────────────────────
export type { OrdinalSceneContext, SceneBuilderFn } from "./stream/ordinalSceneBuilders/types"
export { buildBarScene, buildClusterBarScene } from "./stream/ordinalSceneBuilders/barScene"
export { buildBarFunnelScene } from "./stream/ordinalSceneBuilders/barFunnelScene"
export { buildConnectors } from "./stream/ordinalSceneBuilders/connectorScene"
export { buildFunnelScene } from "./stream/ordinalSceneBuilders/funnelScene"
export { buildPieScene } from "./stream/ordinalSceneBuilders/pieScene"
export { buildPointScene, buildSwarmScene } from "./stream/ordinalSceneBuilders/pointScene"
export { buildBoxplotScene, buildViolinScene, buildHistogramScene, buildRidgelineScene } from "./stream/ordinalSceneBuilders/statisticalScene"
export { buildSwimlaneScene } from "./stream/ordinalSceneBuilders/swimlaneScene"
export { buildTimelineScene } from "./stream/ordinalSceneBuilders/timelineScene"

// ── Network types ────────────────────────────────────────────────────
export type {
  TensionConfig,
  RealtimeNode,
  RealtimeEdge,
  BezierPoint,
  BezierCache,
  Particle,
  ParticleStyle,
  EdgePush,
  RealtimeNetworkFrameHandle,
  RealtimeNetworkFrameProps,
  NetworkChartType,
  NetworkCircleNode,
  NetworkRectNode,
  NetworkArcNode,
  NetworkLineEdge,
  NetworkBezierEdge,
  NetworkRibbonEdge,
  NetworkCurvedEdge,
  NetworkSceneNode,
  NetworkSceneEdge,
  NetworkLabel,
  NetworkLayoutPlugin,
  ThresholdAlertConfig,
  NetworkPipelineConfig,
  StreamNetworkFrameProps,
  StreamNetworkFrameHandle,
  NetworkRendererFn,
} from "./stream/networkTypes"

export { DEFAULT_TENSION_CONFIG, DEFAULT_PARTICLE_STYLE } from "./stream/networkTypes"

// ── Network pipeline ─────────────────────────────────────────────────
export { NetworkPipelineStore } from "./stream/NetworkPipelineStore"

// ── Network hit testing ──────────────────────────────────────────────
export { findNearestNetworkNode } from "./stream/NetworkCanvasHitTester"
export type { NetworkHitResult } from "./stream/NetworkCanvasHitTester"

// ── Network layout plugins ───────────────────────────────────────────
export {
  networkLayoutRegistry,
  getLayoutPlugin,
  forceLayoutPlugin,
  sankeyLayoutPlugin,
  chordLayoutPlugin,
  hierarchyLayoutPlugin,
  orbitLayoutPlugin,
} from "./stream/layouts/index"

// ── Network / hierarchy scene builders ───────────────────────────────
export {
  buildTreeScene,
  buildRectScene,
  buildCircleScene,
  generateTreeEdgePath,
} from "./stream/layouts/hierarchySceneBuilders"

// ── Network hierarchy utils ──────────────────────────────────────────
export {
  DEPTH_PALETTE,
  parseColor,
  contrastTextColor,
  resolveChildrenAccessor,
  resolveNodeId,
  resolveLabelFn,
  resolveDefaultNodeSize,
} from "./stream/layouts/hierarchyUtils"

// ── Geo types ────────────────────────────────────────────────────────
export type {
  ProjectionProp,
  ProjectionName,
  ProjectionConfig,
  GraticuleConfig,
  DistanceCartogramConfig,
  GeoAreaSceneNode,
  GeoSceneNode,
  GeoScales,
  GeoPipelineConfig,
  StreamGeoFrameProps,
  StreamGeoFrameHandle,
} from "./stream/geoTypes"

// ── Geo pipeline ─────────────────────────────────────────────────────
export { GeoPipelineStore } from "./stream/GeoPipelineStore"

// ── Geo hit testing ──────────────────────────────────────────────────
export { findNearestGeoNode } from "./stream/GeoCanvasHitTester"
export type { GeoHitResult } from "./stream/GeoCanvasHitTester"

// ── Geo tile rendering ───────────────────────────────────────────────
export { TileCache, renderTiles } from "./stream/GeoTileRenderer"
export type { TileURLTemplate, TileRenderOptions } from "./stream/GeoTileRenderer"

// ── Geo particle pool ────────────────────────────────────────────────
export { GeoParticlePool } from "./stream/GeoParticlePool"
export type { GeoParticle, GeoParticleStyle } from "./stream/GeoParticlePool"
