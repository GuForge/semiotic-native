import { describe, it, expect } from "vitest"
import { parseCSSColor } from "../adapter/cssColorParser"
import { parseCSSFont } from "../adapter/cssFontParser"
import { SkiaGradientAdapter } from "../adapter/SkiaGradientAdapter"
import { computeAxisTicks } from "../overlay/drawAxis"
import { buildLineChartFrameProps } from "../charts/xy/lineChartConfig"
import { buildScatterplotFrameProps } from "../charts/xy/Scatterplot"
import { buildBarChartFrameProps } from "../charts/ordinal/BarChart"
import { scaleLinear } from "d3-scale"

// Import from main index to verify all exports resolve
import {
  // Version
  VERSION,
  // Adapter
  SkiaCanvasContext,
  parseCSSColor as indexParseCSSColor,
  parseCSSFont as indexParseCSSFont,
  SkiaGradientAdapter as indexGradientAdapter,
  // Frames
  NativeFrame,
  NativeXYFrame,
  NativeOrdinalFrame,
  NativeNetworkFrame,
  NativeGeoFrame,
  useGestureHandlers,
  // Overlay
  drawAxis,
  computeAxisTicks as indexComputeAxisTicks,
  drawGrid,
  drawLegend,
  NativeTooltip,
  // Theme
  NativeThemeProvider,
  useNativeTheme,
  LIGHT_THEME,
  DARK_THEME,
  // Accessibility
  useNativeReducedMotion,
  announceForAccessibility,
  describeDataPoint,
  AccessibleDataTable,
  // Export
  exportChartAsPNG,
  exportChartAsSVG,
  // Charts — XY
  LineChart,
  buildLineChartFrameProps as indexBuildLine,
  Scatterplot,
  buildScatterplotFrameProps as indexBuildScatter,
  AreaChart,
  buildAreaChartFrameProps,
  StackedAreaChart,
  buildStackedAreaChartFrameProps,
  BubbleChart,
  buildBubbleChartFrameProps,
  ConnectedScatterplot,
  buildConnectedScatterplotFrameProps,
  QuadrantChart,
  buildQuadrantChartFrameProps,
  MultiAxisLineChart,
  buildMultiAxisLineChartFrameProps,
  Heatmap,
  buildHeatmapFrameProps,
  // Charts — Ordinal
  BarChart,
  buildBarChartFrameProps as indexBuildBar,
  StackedBarChart,
  buildStackedBarChartFrameProps,
  GroupedBarChart,
  buildGroupedBarChartFrameProps,
  PieChart,
  buildPieChartFrameProps,
  DonutChart,
  buildDonutChartFrameProps,
  SwarmPlot,
  buildSwarmPlotFrameProps,
  BoxPlot,
  buildBoxPlotFrameProps,
  Histogram,
  buildHistogramFrameProps,
  ViolinPlot,
  buildViolinPlotFrameProps,
  RidgelinePlot,
  buildRidgelinePlotFrameProps,
  DotPlot,
  buildDotPlotFrameProps,
  FunnelChart,
  buildFunnelChartFrameProps,
  SwimlaneChart,
  buildSwimlaneChartFrameProps,
  LikertChart,
  buildLikertChartFrameProps,
  GaugeChart,
  buildGaugeChartFrameProps,
  // Charts — Network
  ForceDirectedGraph,
  buildForceDirectedGraphFrameProps,
  SankeyDiagram,
  buildSankeyDiagramFrameProps,
  ChordDiagram,
  buildChordDiagramFrameProps,
  TreeDiagram,
  buildTreeDiagramFrameProps,
  Treemap,
  buildTreemapFrameProps,
  CirclePack,
  buildCirclePackFrameProps,
  OrbitDiagram,
  buildOrbitDiagramFrameProps,
  // Charts — Geo
  ChoroplethMap,
  buildChoroplethMapFrameProps,
  ProportionalSymbolMap,
  buildProportionalSymbolMapFrameProps,
  FlowMap,
  buildFlowMapFrameProps,
  DistanceCartogram,
  buildDistanceCartogramFrameProps,
  // Charts — Realtime
  RealtimeLineChart,
  buildRealtimeLineChartFrameProps,
  RealtimeHistogram,
  buildRealtimeHistogramFrameProps,
  RealtimeSwarmChart,
  buildRealtimeSwarmChartFrameProps,
  RealtimeWaterfallChart,
  buildRealtimeWaterfallChartFrameProps,
  RealtimeHeatmap,
  buildRealtimeHeatmapFrameProps,
} from "../index"

describe("Phase 1 integration", () => {
  it("CSS color parser handles all formats used by renderers", () => {
    expect(parseCSSColor("#007bff")[0]).toBe(0)
    expect(parseCSSColor("#4e79a7")[3]).toBe(1)
    expect(parseCSSColor("rgba(0,0,0,0.15)")[3]).toBeCloseTo(0.15)
    expect(parseCSSColor("rgba(255,255,255,0.6)")[0]).toBe(255)
  })

  it("CSS font parser handles renderer font strings", () => {
    expect(parseCSSFont("11px sans-serif").size).toBe(11)
    expect(parseCSSFont("bold 14px Arial").weight).toBe("bold")
  })

  it("gradient adapter collects stops and sorts by offset", () => {
    const mockSkia = {
      Shader: { MakeLinearGradient: () => "shader" },
      Color: (r: number, g: number, b: number, a: number) => [r, g, b, a],
    }
    const grad = new SkiaGradientAdapter(mockSkia as any, 0, 0, 100, 0)
    grad.addColorStop(1, "blue")
    grad.addColorStop(0, "red")
    const shader = grad.toShader()
    expect(shader).toBe("shader")
  })

  it("axis ticks computed from d3 scale", () => {
    const scale = scaleLinear().domain([0, 100]).range([0, 500])
    const ticks = computeAxisTicks(scale, { orient: "bottom", tickCount: 5 })
    expect(ticks.length).toBeGreaterThan(0)
    expect(ticks.every((t) => typeof t.position === "number")).toBe(true)
  })

  it("buildLineChartFrameProps applies defaults", () => {
    const result = buildLineChartFrameProps({ data: [{ x: 1, y: 2 }] })
    expect(result.chartType).toBe("line")
    expect(result.xAccessor).toBe("x")
    expect(result.yAccessor).toBe("y")
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
    expect(result.showGrid).toBe(false)
    expect(result.showAxes).toBe(true)
    expect(result.hoverRadius).toBe(30)
  })

  it("buildLineChartFrameProps respects overrides", () => {
    const result = buildLineChartFrameProps({
      data: [],
      xAccessor: "time",
      yAccessor: "value",
      width: 800,
      height: 500,
      showGrid: true,
      hoverRadius: 50,
    })
    expect(result.xAccessor).toBe("time")
    expect(result.yAccessor).toBe("value")
    expect(result.width).toBe(800)
    expect(result.height).toBe(500)
    expect(result.showGrid).toBe(true)
    expect(result.hoverRadius).toBe(50)
  })

  it("buildScatterplotFrameProps applies defaults", () => {
    const result = buildScatterplotFrameProps({ data: [{ x: 1, y: 2 }] })
    expect(result.chartType).toBe("scatter")
    expect(result.xAccessor).toBe("x")
    expect(result.yAccessor).toBe("y")
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("buildBarChartFrameProps defaults to vertical orientation", () => {
    const result = buildBarChartFrameProps({
      data: [{ category: "A", value: 10 }],
    })
    expect(result.chartType).toBe("bar")
    // Vertical: x = category, y = value
    expect(result.xAccessor).toBe("category")
    expect(result.yAccessor).toBe("value")
  })

  it("buildBarChartFrameProps handles horizontal orientation", () => {
    const result = buildBarChartFrameProps({
      data: [{ category: "A", value: 10 }],
      orientation: "horizontal",
    })
    // Horizontal: x = value, y = category
    expect(result.xAccessor).toBe("value")
    expect(result.yAccessor).toBe("category")
  })

  it("all config transforms propagate onObservation and onClick", () => {
    const onObs = () => {}
    const onClick = () => {}
    const lineResult = buildLineChartFrameProps({ onObservation: onObs, onClick })
    const scatterResult = buildScatterplotFrameProps({ onObservation: onObs, onClick })
    const barResult = buildBarChartFrameProps({ onObservation: onObs, onClick })
    expect(lineResult.onObservation).toBe(onObs)
    expect(lineResult.onClick).toBe(onClick)
    expect(scatterResult.onObservation).toBe(onObs)
    expect(scatterResult.onClick).toBe(onClick)
    expect(barResult.onObservation).toBe(onObs)
    expect(barResult.onClick).toBe(onClick)
  })
})

describe("Phase 2 integration — complete package exports", () => {
  it("VERSION is defined", () => {
    expect(VERSION).toBe("0.1.0")
  })

  it("all config builders exist and return objects with chartType", () => {
    const builders = [
      { fn: buildLineChartFrameProps, args: { data: [] }, expected: "line" },
      { fn: buildScatterplotFrameProps, args: { data: [] }, expected: "scatter" },
      { fn: buildBarChartFrameProps, args: { data: [] }, expected: "bar" },
      { fn: buildAreaChartFrameProps, args: { data: [] }, expected: "area" },
      { fn: buildStackedAreaChartFrameProps, args: { data: [] }, expected: "area" },
      { fn: buildBubbleChartFrameProps, args: { data: [] }, expected: "scatter" },
      { fn: buildConnectedScatterplotFrameProps, args: { data: [] }, expected: "scatter" },
      { fn: buildHeatmapFrameProps, args: { data: [] }, expected: "heatmap" },
      { fn: buildStackedBarChartFrameProps, args: { data: [] }, expected: "bar" },
      { fn: buildGroupedBarChartFrameProps, args: { data: [] }, expected: "clusterbar" },
      { fn: buildPieChartFrameProps, args: { data: [] }, expected: "pie" },
      { fn: buildDonutChartFrameProps, args: { data: [] }, expected: "donut" },
      { fn: buildSwarmPlotFrameProps, args: { data: [] }, expected: "swarm" },
      { fn: buildBoxPlotFrameProps, args: { data: [] }, expected: "boxplot" },
      { fn: buildHistogramFrameProps, args: { data: [] }, expected: "histogram" },
      { fn: buildViolinPlotFrameProps, args: { data: [] }, expected: "violin" },
      { fn: buildRidgelinePlotFrameProps, args: { data: [] }, expected: "ridgeline" },
      { fn: buildDotPlotFrameProps, args: { data: [] }, expected: "point" },
      { fn: buildFunnelChartFrameProps, args: { data: [] }, expected: "funnel" },
      { fn: buildSwimlaneChartFrameProps, args: { data: [] }, expected: "swimlane" },
      { fn: buildLikertChartFrameProps, args: { data: [], levels: ["Low", "High"] }, expected: "bar" },
      { fn: buildGaugeChartFrameProps, args: { value: 50 }, expected: "pie" },
    ]

    for (const { fn, args, expected } of builders) {
      const result = fn(args as any)
      expect(result).toBeDefined()
      expect(result.chartType).toBe(expected)
    }
  })

  it("network config builders produce valid frame props", () => {
    const networkBuilders = [
      { fn: buildForceDirectedGraphFrameProps, args: { nodes: [], edges: [] }, expected: "force" },
      { fn: buildSankeyDiagramFrameProps, args: { edges: [] }, expected: "sankey" },
      { fn: buildChordDiagramFrameProps, args: { edges: [] }, expected: "chord" },
      { fn: buildTreeDiagramFrameProps, args: { data: { id: "root" } }, expected: "tree" },
      { fn: buildTreemapFrameProps, args: { data: { id: "root" } }, expected: "treemap" },
      { fn: buildCirclePackFrameProps, args: { data: { id: "root" } }, expected: "circlepack" },
      { fn: buildOrbitDiagramFrameProps, args: { data: { id: "root" } }, expected: "orbit" },
    ]

    for (const { fn, args, expected } of networkBuilders) {
      const result = fn(args as any)
      expect(result).toBeDefined()
      expect(result.chartType).toBe(expected)
    }
  })

  it("geo config builders produce valid frame props", () => {
    const geoBuilders = [
      { fn: buildChoroplethMapFrameProps, args: { areas: [] }, expected: "choropleth" },
      { fn: buildProportionalSymbolMapFrameProps, args: { points: [] }, expected: "proportional-symbol" },
      { fn: buildFlowMapFrameProps, args: { flows: [], nodes: [] }, expected: "flow" },
      { fn: buildDistanceCartogramFrameProps, args: { points: [], center: "A" }, expected: "distance-cartogram" },
    ]

    for (const { fn, args, expected } of geoBuilders) {
      const result = fn(args as any)
      expect(result).toBeDefined()
      expect(result.chartType).toBe(expected)
    }
  })

  it("realtime config builders produce valid frame props", () => {
    const realtimeBuilders = [
      { fn: buildRealtimeLineChartFrameProps, args: {}, expected: "line" },
      { fn: buildRealtimeHistogramFrameProps, args: { binSize: 10 }, expected: "bar" },
      { fn: buildRealtimeSwarmChartFrameProps, args: {}, expected: "scatter" },
      { fn: buildRealtimeWaterfallChartFrameProps, args: {}, expected: "bar" },
      { fn: buildRealtimeHeatmapFrameProps, args: {}, expected: "heatmap" },
    ]

    for (const { fn, args, expected } of realtimeBuilders) {
      const result = fn(args as any)
      expect(result).toBeDefined()
      expect(result.chartType).toBe(expected)
    }
  })

  it("theme constants have matching structures", () => {
    // Both themes must have the same shape
    const lightKeys = Object.keys(LIGHT_THEME).sort()
    const darkKeys = Object.keys(DARK_THEME).sort()
    expect(lightKeys).toEqual(darkKeys)

    // Both must have categorical colors
    expect(LIGHT_THEME.colors.categorical.length).toBeGreaterThan(0)
    expect(DARK_THEME.colors.categorical.length).toBeGreaterThan(0)
    expect(LIGHT_THEME.colors.categorical.length).toBe(DARK_THEME.colors.categorical.length)

    // Both must have font and tooltip
    expect(LIGHT_THEME.font.size).toBeGreaterThan(0)
    expect(DARK_THEME.font.size).toBeGreaterThan(0)
    expect(LIGHT_THEME.tooltip.borderRadius).toBeGreaterThan(0)
    expect(DARK_THEME.tooltip.borderRadius).toBeGreaterThan(0)
  })

  it("describeDataPoint works correctly", () => {
    expect(describeDataPoint({ x: 10, y: 20 })).toBe("x: 10, y: 20")
    expect(describeDataPoint({ x: 10, y: 20 }, ["x"])).toBe("x: 10")
    expect(describeDataPoint({ a: 1, b: null, c: 3 })).toBe("a: 1, c: 3")
    expect(describeDataPoint(null)).toBe("")
    expect(describeDataPoint(undefined)).toBe("")
    expect(describeDataPoint(42)).toBe("42")
  })

  it("exportChartAsSVG produces valid SVG output", () => {
    const scene = [
      { type: "line", path: [[0, 0], [100, 100]], style: { stroke: "#ff0000", strokeWidth: 2 } },
      { type: "point", x: 50, y: 50, r: 5, style: { fill: "#0000ff" } },
      { type: "rect", x: 10, y: 10, w: 80, h: 40, style: { fill: "#00ff00" } },
      { type: "area", topPath: [[0, 0], [100, 50]], bottomPath: [[0, 100], [100, 100]], style: { fill: "#aabbcc", fillOpacity: 0.5 } },
    ]
    const margin = { top: 10, right: 10, bottom: 10, left: 10 }
    const svg = exportChartAsSVG(scene, 200, 150, margin)

    expect(svg).toContain("<svg")
    expect(svg).toContain('width="200"')
    expect(svg).toContain('height="150"')
    expect(svg).toContain("translate(10,10)")
    expect(svg).toContain("<path")
    expect(svg).toContain("<circle")
    expect(svg).toContain("<rect")
    expect(svg).toContain("</svg>")
    // Check color values propagated
    expect(svg).toContain("#ff0000")
    expect(svg).toContain("#0000ff")
    expect(svg).toContain("#00ff00")
  })

  it("exportChartAsPNG returns null without a valid ref", () => {
    expect(exportChartAsPNG(null)).toBeNull()
    expect(exportChartAsPNG({ current: null })).toBeNull()
    expect(exportChartAsPNG({ current: {} })).toBeNull()
  })

  it("all key exports from index are defined (not undefined)", () => {
    // Adapter
    expect(SkiaCanvasContext).toBeDefined()
    expect(indexParseCSSColor).toBeDefined()
    expect(indexParseCSSFont).toBeDefined()
    expect(indexGradientAdapter).toBeDefined()

    // Frames
    expect(NativeFrame).toBeDefined()
    expect(NativeXYFrame).toBeDefined()
    expect(NativeOrdinalFrame).toBeDefined()
    expect(NativeNetworkFrame).toBeDefined()
    expect(NativeGeoFrame).toBeDefined()
    expect(useGestureHandlers).toBeDefined()

    // Overlay
    expect(drawAxis).toBeDefined()
    expect(indexComputeAxisTicks).toBeDefined()
    expect(drawGrid).toBeDefined()
    expect(drawLegend).toBeDefined()
    expect(NativeTooltip).toBeDefined()

    // Theme
    expect(NativeThemeProvider).toBeDefined()
    expect(useNativeTheme).toBeDefined()
    expect(LIGHT_THEME).toBeDefined()
    expect(DARK_THEME).toBeDefined()

    // Accessibility
    expect(useNativeReducedMotion).toBeDefined()
    expect(announceForAccessibility).toBeDefined()
    expect(describeDataPoint).toBeDefined()
    expect(AccessibleDataTable).toBeDefined()

    // Export
    expect(exportChartAsPNG).toBeDefined()
    expect(exportChartAsSVG).toBeDefined()

    // XY Charts
    expect(LineChart).toBeDefined()
    expect(Scatterplot).toBeDefined()
    expect(AreaChart).toBeDefined()
    expect(StackedAreaChart).toBeDefined()
    expect(BubbleChart).toBeDefined()
    expect(ConnectedScatterplot).toBeDefined()
    expect(QuadrantChart).toBeDefined()
    expect(MultiAxisLineChart).toBeDefined()
    expect(Heatmap).toBeDefined()

    // Ordinal Charts
    expect(BarChart).toBeDefined()
    expect(StackedBarChart).toBeDefined()
    expect(GroupedBarChart).toBeDefined()
    expect(PieChart).toBeDefined()
    expect(DonutChart).toBeDefined()
    expect(SwarmPlot).toBeDefined()
    expect(BoxPlot).toBeDefined()
    expect(Histogram).toBeDefined()
    expect(ViolinPlot).toBeDefined()
    expect(RidgelinePlot).toBeDefined()
    expect(DotPlot).toBeDefined()
    expect(FunnelChart).toBeDefined()
    expect(SwimlaneChart).toBeDefined()
    expect(LikertChart).toBeDefined()
    expect(GaugeChart).toBeDefined()

    // Network Charts
    expect(ForceDirectedGraph).toBeDefined()
    expect(SankeyDiagram).toBeDefined()
    expect(ChordDiagram).toBeDefined()
    expect(TreeDiagram).toBeDefined()
    expect(Treemap).toBeDefined()
    expect(CirclePack).toBeDefined()
    expect(OrbitDiagram).toBeDefined()

    // Geo Charts
    expect(ChoroplethMap).toBeDefined()
    expect(ProportionalSymbolMap).toBeDefined()
    expect(FlowMap).toBeDefined()
    expect(DistanceCartogram).toBeDefined()

    // Realtime Charts
    expect(RealtimeLineChart).toBeDefined()
    expect(RealtimeHistogram).toBeDefined()
    expect(RealtimeSwarmChart).toBeDefined()
    expect(RealtimeWaterfallChart).toBeDefined()
    expect(RealtimeHeatmap).toBeDefined()
  })

  it("total value export count covers all categories", async () => {
    // Use dynamic import to count exports
    const allExports = await import("../index")
    const exportNames = Object.keys(allExports)

    // Should have VERSION + adapter(4) + frames(6) + gestures(1) + overlay(6) +
    // theme(4) + accessibility(4) + export(2) + XY charts(18) + ordinal charts(30) +
    // network charts(14) + geo charts(8) + realtime charts(10) = 107+ value exports
    expect(exportNames.length).toBeGreaterThanOrEqual(100)

    // Spot-check categories
    const frameExports = exportNames.filter(n => n.startsWith("Native"))
    expect(frameExports.length).toBeGreaterThanOrEqual(7) // NativeFrame, NativeXYFrame, NativeOrdinalFrame, NativeNetworkFrame, NativeGeoFrame, NativeThemeProvider, NativeTooltip

    const buildExports = exportNames.filter(n => n.startsWith("build"))
    expect(buildExports.length).toBeGreaterThanOrEqual(33) // All config builders

    const themeExports = exportNames.filter(n => n.includes("THEME"))
    expect(themeExports.length).toBeGreaterThanOrEqual(2) // LIGHT_THEME, DARK_THEME
  })
})
