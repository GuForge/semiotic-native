import { describe, it, expect } from "vitest"
import { buildAreaChartFrameProps } from "../xy/AreaChart"
import { buildStackedAreaChartFrameProps } from "../xy/StackedAreaChart"
import { buildBubbleChartFrameProps } from "../xy/BubbleChart"
import { buildConnectedScatterplotFrameProps } from "../xy/ConnectedScatterplot"
import { buildQuadrantChartFrameProps } from "../xy/QuadrantChart"
import { buildMultiAxisLineChartFrameProps } from "../xy/MultiAxisLineChart"
import { buildHeatmapFrameProps } from "../xy/Heatmap"

const sampleData = [
  { x: 1, y: 10 },
  { x: 2, y: 20 },
  { x: 3, y: 30 },
]

describe("AreaChart config transform", () => {
  it("sets chartType to area", () => {
    const result = buildAreaChartFrameProps({ data: sampleData })
    expect(result.chartType).toBe("area")
  })

  it("applies default dimensions", () => {
    const result = buildAreaChartFrameProps({ data: [] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("applies area-specific defaults", () => {
    const result = buildAreaChartFrameProps({ data: [] })
    expect(result.areaOpacity).toBe(0.7)
    expect(result.showLine).toBe(true)
  })

  it("passes through accessors", () => {
    const result = buildAreaChartFrameProps({
      data: sampleData,
      xAccessor: "time",
      yAccessor: "value",
    })
    expect(result.xAccessor).toBe("time")
    expect(result.yAccessor).toBe("value")
  })
})

describe("StackedAreaChart config transform", () => {
  it("sets chartType to area", () => {
    const result = buildStackedAreaChartFrameProps({
      data: sampleData,
      areaBy: "category",
    })
    expect(result.chartType).toBe("area")
  })

  it("applies default dimensions", () => {
    const result = buildStackedAreaChartFrameProps({
      data: [],
      areaBy: "category",
    })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("passes through areaBy and defaults normalize", () => {
    const result = buildStackedAreaChartFrameProps({
      data: sampleData,
      areaBy: "region",
    })
    expect(result.areaBy).toBe("region")
    expect(result.normalize).toBe(false)
  })

  it("respects normalize prop", () => {
    const result = buildStackedAreaChartFrameProps({
      data: sampleData,
      areaBy: "region",
      normalize: true,
    })
    expect(result.normalize).toBe(true)
  })
})

describe("BubbleChart config transform", () => {
  it("sets chartType to scatter", () => {
    const result = buildBubbleChartFrameProps({
      data: sampleData,
      sizeBy: "weight",
    })
    expect(result.chartType).toBe("scatter")
  })

  it("applies default dimensions", () => {
    const result = buildBubbleChartFrameProps({
      data: [],
      sizeBy: "weight",
    })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("passes through sizeBy and applies defaults", () => {
    const result = buildBubbleChartFrameProps({
      data: sampleData,
      sizeBy: "population",
    })
    expect(result.sizeBy).toBe("population")
    expect(result.sizeRange).toEqual([5, 40])
    expect(result.bubbleOpacity).toBe(0.6)
  })

  it("respects custom sizeRange", () => {
    const result = buildBubbleChartFrameProps({
      data: sampleData,
      sizeBy: "weight",
      sizeRange: [10, 80],
    })
    expect(result.sizeRange).toEqual([10, 80])
  })
})

describe("ConnectedScatterplot config transform", () => {
  it("sets chartType to scatter", () => {
    const result = buildConnectedScatterplotFrameProps({ data: sampleData })
    expect(result.chartType).toBe("scatter")
  })

  it("applies default dimensions", () => {
    const result = buildConnectedScatterplotFrameProps({ data: [] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("passes through orderAccessor", () => {
    const result = buildConnectedScatterplotFrameProps({
      data: sampleData,
      orderAccessor: "time",
    })
    expect(result.orderAccessor).toBe("time")
  })

  it("defaults pointRadius to 4", () => {
    const result = buildConnectedScatterplotFrameProps({ data: sampleData })
    expect(result.pointRadius).toBe(4)
  })
})

describe("QuadrantChart config transform", () => {
  const quadrants = {
    topRight: { label: "Stars", color: "#4caf50" },
    topLeft: { label: "Question Marks", color: "#ff9800" },
    bottomRight: { label: "Cash Cows", color: "#2196f3" },
    bottomLeft: { label: "Dogs", color: "#f44336" },
  }

  it("sets chartType to scatter", () => {
    const result = buildQuadrantChartFrameProps({
      data: sampleData,
      quadrants,
    })
    expect(result.chartType).toBe("scatter")
  })

  it("applies default dimensions", () => {
    const result = buildQuadrantChartFrameProps({ data: [], quadrants })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("passes through quadrants config", () => {
    const result = buildQuadrantChartFrameProps({
      data: sampleData,
      quadrants,
    })
    expect(result.quadrants).toBe(quadrants)
  })

  it("passes through center values", () => {
    const result = buildQuadrantChartFrameProps({
      data: sampleData,
      quadrants,
      xCenter: 50,
      yCenter: 50,
    })
    expect(result.xCenter).toBe(50)
    expect(result.yCenter).toBe(50)
  })
})

describe("MultiAxisLineChart config transform", () => {
  const series = [
    { yAccessor: "revenue", label: "Revenue" },
    { yAccessor: "cost", label: "Cost" },
  ]

  it("sets chartType to line", () => {
    const result = buildMultiAxisLineChartFrameProps({
      data: sampleData,
      series,
    })
    expect(result.chartType).toBe("line")
  })

  it("applies default dimensions with wider margins", () => {
    const result = buildMultiAxisLineChartFrameProps({ data: [], series })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
    expect(result.margin).toEqual({ top: 20, right: 60, bottom: 40, left: 60 })
  })

  it("uses first series yAccessor as primary", () => {
    const result = buildMultiAxisLineChartFrameProps({
      data: sampleData,
      series,
    })
    expect(result.yAccessor).toBe("revenue")
  })

  it("passes through series and applies defaults", () => {
    const result = buildMultiAxisLineChartFrameProps({
      data: sampleData,
      series,
    })
    expect(result.series).toBe(series)
    expect(result.curve).toBe("monotoneX")
    expect(result.lineWidth).toBe(2)
  })
})

describe("Heatmap config transform", () => {
  it("sets chartType to heatmap", () => {
    const result = buildHeatmapFrameProps({ data: sampleData })
    expect(result.chartType).toBe("heatmap")
  })

  it("applies default dimensions", () => {
    const result = buildHeatmapFrameProps({ data: [] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("applies heatmap-specific defaults", () => {
    const result = buildHeatmapFrameProps({ data: [] })
    expect(result.valueAccessor).toBe("value")
    expect(result.colorScheme).toBe("blues")
    expect(result.showValues).toBe(false)
  })

  it("passes through accessors", () => {
    const result = buildHeatmapFrameProps({
      data: sampleData,
      xAccessor: "day",
      yAccessor: "hour",
      valueAccessor: "count",
    })
    expect(result.xAccessor).toBe("day")
    expect(result.yAccessor).toBe("hour")
    expect(result.valueAccessor).toBe("count")
  })
})
