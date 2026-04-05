import { describe, it, expect } from "vitest"
import { buildStackedBarChartFrameProps } from "../ordinal/StackedBarChart"
import { buildGroupedBarChartFrameProps } from "../ordinal/GroupedBarChart"
import { buildPieChartFrameProps } from "../ordinal/PieChart"
import { buildDonutChartFrameProps } from "../ordinal/DonutChart"
import { buildSwarmPlotFrameProps } from "../ordinal/SwarmPlot"
import { buildBoxPlotFrameProps } from "../ordinal/BoxPlot"
import { buildHistogramFrameProps } from "../ordinal/Histogram"
import { buildViolinPlotFrameProps } from "../ordinal/ViolinPlot"
import { buildRidgelinePlotFrameProps } from "../ordinal/RidgelinePlot"
import { buildDotPlotFrameProps } from "../ordinal/DotPlot"
import { buildFunnelChartFrameProps } from "../ordinal/FunnelChart"
import { buildSwimlaneChartFrameProps } from "../ordinal/SwimlaneChart"
import { buildLikertChartFrameProps } from "../ordinal/LikertChart"
import { buildGaugeChartFrameProps } from "../ordinal/GaugeChart"

const sampleData = [
  { category: "A", value: 10 },
  { category: "B", value: 20 },
  { category: "C", value: 30 },
]

// --- StackedBarChart ---
describe("StackedBarChart config transform", () => {
  it("sets chartType to bar", () => {
    const result = buildStackedBarChartFrameProps({ data: sampleData, stackBy: "group" })
    expect(result.chartType).toBe("bar")
  })

  it("applies default dimensions", () => {
    const result = buildStackedBarChartFrameProps({ data: [], stackBy: "group" })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("defaults to vertical projection", () => {
    const result = buildStackedBarChartFrameProps({ data: [], stackBy: "group" })
    expect(result.projection).toBe("vertical")
  })

  it("passes through stackBy and normalize", () => {
    const result = buildStackedBarChartFrameProps({ data: sampleData, stackBy: "region", normalize: true })
    expect(result.stackBy).toBe("region")
    expect(result.normalize).toBe(true)
  })

  it("defaults normalize to false", () => {
    const result = buildStackedBarChartFrameProps({ data: sampleData, stackBy: "group" })
    expect(result.normalize).toBe(false)
  })

  it("defaults barPadding to 40", () => {
    const result = buildStackedBarChartFrameProps({ data: [], stackBy: "group" })
    expect(result.barPadding).toBe(40)
  })
})

// --- GroupedBarChart ---
describe("GroupedBarChart config transform", () => {
  it("sets chartType to clusterbar", () => {
    const result = buildGroupedBarChartFrameProps({ data: sampleData, groupBy: "type" })
    expect(result.chartType).toBe("clusterbar")
  })

  it("applies default dimensions", () => {
    const result = buildGroupedBarChartFrameProps({ data: [], groupBy: "type" })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("defaults to vertical projection", () => {
    const result = buildGroupedBarChartFrameProps({ data: [], groupBy: "type" })
    expect(result.projection).toBe("vertical")
  })

  it("passes through groupBy", () => {
    const result = buildGroupedBarChartFrameProps({ data: sampleData, groupBy: "channel" })
    expect(result.groupBy).toBe("channel")
  })

  it("defaults barPadding to 60", () => {
    const result = buildGroupedBarChartFrameProps({ data: [], groupBy: "type" })
    expect(result.barPadding).toBe(60)
  })
})

// --- PieChart ---
describe("PieChart config transform", () => {
  it("sets chartType to pie", () => {
    const result = buildPieChartFrameProps({ data: sampleData })
    expect(result.chartType).toBe("pie")
  })

  it("applies default dimensions", () => {
    const result = buildPieChartFrameProps({ data: [] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("sets radial projection", () => {
    const result = buildPieChartFrameProps({ data: [] })
    expect(result.projection).toBe("radial")
  })

  it("defaults startAngle to 0", () => {
    const result = buildPieChartFrameProps({ data: [] })
    expect(result.startAngle).toBe(0)
  })

  it("disables grid and axes", () => {
    const result = buildPieChartFrameProps({ data: [] })
    expect(result.showGrid).toBe(false)
    expect(result.showAxes).toBe(false)
  })

  it("passes through accessors", () => {
    const result = buildPieChartFrameProps({ data: sampleData, categoryAccessor: "name", valueAccessor: "count" })
    expect(result.xAccessor).toBe("name")
    expect(result.yAccessor).toBe("count")
  })
})

// --- DonutChart ---
describe("DonutChart config transform", () => {
  it("sets chartType to donut", () => {
    const result = buildDonutChartFrameProps({ data: sampleData })
    expect(result.chartType).toBe("donut")
  })

  it("applies default dimensions", () => {
    const result = buildDonutChartFrameProps({ data: [] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("sets radial projection", () => {
    const result = buildDonutChartFrameProps({ data: [] })
    expect(result.projection).toBe("radial")
  })

  it("defaults innerRadius to 60", () => {
    const result = buildDonutChartFrameProps({ data: [] })
    expect(result.innerRadius).toBe(60)
  })

  it("respects custom innerRadius", () => {
    const result = buildDonutChartFrameProps({ data: [], innerRadius: 80 })
    expect(result.innerRadius).toBe(80)
  })
})

// --- SwarmPlot ---
describe("SwarmPlot config transform", () => {
  it("sets chartType to swarm", () => {
    const result = buildSwarmPlotFrameProps({ data: sampleData })
    expect(result.chartType).toBe("swarm")
  })

  it("applies default dimensions", () => {
    const result = buildSwarmPlotFrameProps({ data: [] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("defaults to vertical projection", () => {
    const result = buildSwarmPlotFrameProps({ data: [] })
    expect(result.projection).toBe("vertical")
  })

  it("defaults pointRadius to 5", () => {
    const result = buildSwarmPlotFrameProps({ data: [] })
    expect(result.pointRadius).toBe(5)
  })

  it("defaults pointOpacity to 0.8", () => {
    const result = buildSwarmPlotFrameProps({ data: [] })
    expect(result.pointOpacity).toBe(0.8)
  })
})

// --- BoxPlot ---
describe("BoxPlot config transform", () => {
  it("sets chartType to boxplot", () => {
    const result = buildBoxPlotFrameProps({ data: sampleData })
    expect(result.chartType).toBe("boxplot")
  })

  it("applies default dimensions", () => {
    const result = buildBoxPlotFrameProps({ data: [] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("defaults to vertical projection", () => {
    const result = buildBoxPlotFrameProps({ data: [] })
    expect(result.projection).toBe("vertical")
  })

  it("defaults showOutliers to true", () => {
    const result = buildBoxPlotFrameProps({ data: [] })
    expect(result.showOutliers).toBe(true)
  })

  it("defaults outlierRadius to 3", () => {
    const result = buildBoxPlotFrameProps({ data: [] })
    expect(result.outlierRadius).toBe(3)
  })
})

// --- Histogram ---
describe("Histogram config transform", () => {
  it("sets chartType to histogram", () => {
    const result = buildHistogramFrameProps({ data: sampleData })
    expect(result.chartType).toBe("histogram")
  })

  it("applies default dimensions", () => {
    const result = buildHistogramFrameProps({ data: [] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("sets horizontal projection", () => {
    const result = buildHistogramFrameProps({ data: [] })
    expect(result.projection).toBe("horizontal")
  })

  it("defaults bins to 25", () => {
    const result = buildHistogramFrameProps({ data: [] })
    expect(result.bins).toBe(25)
  })

  it("defaults relative to false", () => {
    const result = buildHistogramFrameProps({ data: [] })
    expect(result.relative).toBe(false)
  })
})

// --- ViolinPlot ---
describe("ViolinPlot config transform", () => {
  it("sets chartType to violin", () => {
    const result = buildViolinPlotFrameProps({ data: sampleData })
    expect(result.chartType).toBe("violin")
  })

  it("applies default dimensions", () => {
    const result = buildViolinPlotFrameProps({ data: [] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("defaults to vertical projection", () => {
    const result = buildViolinPlotFrameProps({ data: [] })
    expect(result.projection).toBe("vertical")
  })

  it("defaults bins to 20", () => {
    const result = buildViolinPlotFrameProps({ data: [] })
    expect(result.bins).toBe(20)
  })

  it("defaults showIQR to true", () => {
    const result = buildViolinPlotFrameProps({ data: [] })
    expect(result.showIQR).toBe(true)
  })
})

// --- RidgelinePlot ---
describe("RidgelinePlot config transform", () => {
  it("sets chartType to ridgeline", () => {
    const result = buildRidgelinePlotFrameProps({ data: sampleData })
    expect(result.chartType).toBe("ridgeline")
  })

  it("applies default dimensions", () => {
    const result = buildRidgelinePlotFrameProps({ data: [] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("defaults to vertical projection", () => {
    const result = buildRidgelinePlotFrameProps({ data: [] })
    expect(result.projection).toBe("vertical")
  })

  it("defaults amplitude to 1.5", () => {
    const result = buildRidgelinePlotFrameProps({ data: [] })
    expect(result.amplitude).toBe(1.5)
  })

  it("defaults bins to 20", () => {
    const result = buildRidgelinePlotFrameProps({ data: [] })
    expect(result.bins).toBe(20)
  })
})

// --- DotPlot ---
describe("DotPlot config transform", () => {
  it("sets chartType to point", () => {
    const result = buildDotPlotFrameProps({ data: sampleData })
    expect(result.chartType).toBe("point")
  })

  it("applies default dimensions", () => {
    const result = buildDotPlotFrameProps({ data: [] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("defaults to vertical projection", () => {
    const result = buildDotPlotFrameProps({ data: [] })
    expect(result.projection).toBe("vertical")
  })

  it("defaults sort to true", () => {
    const result = buildDotPlotFrameProps({ data: [] })
    expect(result.sort).toBe(true)
  })

  it("defaults dotRadius to 5", () => {
    const result = buildDotPlotFrameProps({ data: [] })
    expect(result.dotRadius).toBe(5)
  })

  it("defaults showGrid to true", () => {
    const result = buildDotPlotFrameProps({ data: [] })
    expect(result.showGrid).toBe(true)
  })
})

// --- FunnelChart ---
describe("FunnelChart config transform", () => {
  it("sets chartType to funnel", () => {
    const result = buildFunnelChartFrameProps({ data: sampleData })
    expect(result.chartType).toBe("funnel")
  })

  it("applies default dimensions", () => {
    const result = buildFunnelChartFrameProps({ data: [] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("defaults to horizontal projection", () => {
    const result = buildFunnelChartFrameProps({ data: [] })
    expect(result.projection).toBe("horizontal")
  })

  it("defaults connectorOpacity to 0.3", () => {
    const result = buildFunnelChartFrameProps({ data: [] })
    expect(result.connectorOpacity).toBe(0.3)
  })

  it("uses step as default xAccessor", () => {
    const result = buildFunnelChartFrameProps({ data: [] })
    expect(result.xAccessor).toBe("step")
  })
})

// --- SwimlaneChart ---
describe("SwimlaneChart config transform", () => {
  it("sets chartType to swimlane", () => {
    const result = buildSwimlaneChartFrameProps({ data: sampleData, subcategoryAccessor: "task" })
    expect(result.chartType).toBe("swimlane")
  })

  it("applies default dimensions", () => {
    const result = buildSwimlaneChartFrameProps({ data: [], subcategoryAccessor: "task" })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("defaults to horizontal projection", () => {
    const result = buildSwimlaneChartFrameProps({ data: [], subcategoryAccessor: "task" })
    expect(result.projection).toBe("horizontal")
  })

  it("passes through subcategoryAccessor", () => {
    const result = buildSwimlaneChartFrameProps({ data: sampleData, subcategoryAccessor: "phase" })
    expect(result.subcategoryAccessor).toBe("phase")
  })

  it("defaults barPadding to 40", () => {
    const result = buildSwimlaneChartFrameProps({ data: [], subcategoryAccessor: "task" })
    expect(result.barPadding).toBe(40)
  })

  it("defaults colorBy to subcategoryAccessor", () => {
    const result = buildSwimlaneChartFrameProps({ data: [], subcategoryAccessor: "task" })
    expect(result.colorBy).toBe("task")
  })
})

// --- LikertChart ---
describe("LikertChart config transform", () => {
  const levels = ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"]

  it("sets chartType to bar", () => {
    const result = buildLikertChartFrameProps({ data: sampleData, levels })
    expect(result.chartType).toBe("bar")
  })

  it("applies default dimensions", () => {
    const result = buildLikertChartFrameProps({ data: [], levels })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("defaults to horizontal projection", () => {
    const result = buildLikertChartFrameProps({ data: [], levels })
    expect(result.projection).toBe("horizontal")
  })

  it("passes through levels", () => {
    const result = buildLikertChartFrameProps({ data: sampleData, levels })
    expect(result.levels).toBe(levels)
  })

  it("uses question as default xAccessor", () => {
    const result = buildLikertChartFrameProps({ data: [], levels })
    expect(result.xAccessor).toBe("question")
  })

  it("has wider left margin for labels", () => {
    const result = buildLikertChartFrameProps({ data: [], levels })
    expect(result.margin?.left).toBe(120)
  })
})

// --- GaugeChart ---
describe("GaugeChart config transform", () => {
  it("sets chartType to pie", () => {
    const result = buildGaugeChartFrameProps({ value: 75 })
    expect(result.chartType).toBe("pie")
  })

  it("applies default dimensions", () => {
    const result = buildGaugeChartFrameProps({ value: 50 })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("sets radial projection", () => {
    const result = buildGaugeChartFrameProps({ value: 50 })
    expect(result.projection).toBe("radial")
  })

  it("defaults min to 0 and max to 100", () => {
    const result = buildGaugeChartFrameProps({ value: 50 })
    expect(result.gaugeMin).toBe(0)
    expect(result.gaugeMax).toBe(100)
  })

  it("passes through gauge value", () => {
    const result = buildGaugeChartFrameProps({ value: 73 })
    expect(result.gaugeValue).toBe(73)
  })

  it("defaults sweep to 240", () => {
    const result = buildGaugeChartFrameProps({ value: 50 })
    expect(result.sweep).toBe(240)
  })

  it("defaults arcWidth to 0.3", () => {
    const result = buildGaugeChartFrameProps({ value: 50 })
    expect(result.arcWidth).toBe(0.3)
  })

  it("defaults showNeedle to true", () => {
    const result = buildGaugeChartFrameProps({ value: 50 })
    expect(result.showNeedle).toBe(true)
  })

  it("sorts thresholds by value", () => {
    const result = buildGaugeChartFrameProps({
      value: 50,
      thresholds: [
        { value: 80, color: "red" },
        { value: 30, color: "green" },
        { value: 60, color: "yellow" },
      ],
    })
    expect(result.thresholds[0].value).toBe(30)
    expect(result.thresholds[1].value).toBe(60)
    expect(result.thresholds[2].value).toBe(80)
  })

  it("generates data array from thresholds", () => {
    const result = buildGaugeChartFrameProps({
      value: 50,
      thresholds: [{ value: 100, color: "#4caf50", label: "OK" }],
    })
    expect(result.data).toEqual([{ category: "OK", value: 100, color: "#4caf50" }])
  })
})
