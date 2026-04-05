import { describe, it, expect } from "vitest"
import { buildRealtimeLineChartFrameProps } from "../realtime/realtimeLineChartConfig"
import { buildRealtimeHistogramFrameProps } from "../realtime/realtimeHistogramConfig"
import { buildRealtimeSwarmChartFrameProps } from "../realtime/realtimeSwarmChartConfig"
import { buildRealtimeWaterfallChartFrameProps } from "../realtime/realtimeWaterfallChartConfig"
import { buildRealtimeHeatmapFrameProps } from "../realtime/realtimeHeatmapConfig"

const sampleData = [
  { time: 1, value: 10 },
  { time: 2, value: 20 },
  { time: 3, value: 30 },
]

describe("RealtimeLineChart config transform", () => {
  it("sets chartType to line", () => {
    const result = buildRealtimeLineChartFrameProps({ data: sampleData })
    expect(result.chartType).toBe("line")
  })

  it("maps timeAccessor to xAccessor", () => {
    const result = buildRealtimeLineChartFrameProps({ data: sampleData })
    expect(result.xAccessor).toBe("time")
  })

  it("maps valueAccessor to yAccessor", () => {
    const result = buildRealtimeLineChartFrameProps({ data: sampleData })
    expect(result.yAccessor).toBe("value")
  })

  it("applies default dimensions", () => {
    const result = buildRealtimeLineChartFrameProps({ data: [] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("respects custom timeAccessor", () => {
    const result = buildRealtimeLineChartFrameProps({
      data: sampleData,
      timeAccessor: "timestamp",
    })
    expect(result.xAccessor).toBe("timestamp")
  })

  it("respects custom valueAccessor", () => {
    const result = buildRealtimeLineChartFrameProps({
      data: sampleData,
      valueAccessor: "price",
    })
    expect(result.yAccessor).toBe("price")
  })
})

describe("RealtimeHistogram config transform", () => {
  it("sets chartType to bar", () => {
    const result = buildRealtimeHistogramFrameProps({ data: sampleData, binSize: 10 })
    expect(result.chartType).toBe("bar")
  })

  it("maps timeAccessor to xAccessor", () => {
    const result = buildRealtimeHistogramFrameProps({ data: sampleData, binSize: 10 })
    expect(result.xAccessor).toBe("time")
  })

  it("maps valueAccessor to yAccessor", () => {
    const result = buildRealtimeHistogramFrameProps({ data: sampleData, binSize: 10 })
    expect(result.yAccessor).toBe("value")
  })

  it("applies default dimensions", () => {
    const result = buildRealtimeHistogramFrameProps({ data: [], binSize: 10 })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })
})

describe("RealtimeSwarmChart config transform", () => {
  it("sets chartType to scatter", () => {
    const result = buildRealtimeSwarmChartFrameProps({ data: sampleData })
    expect(result.chartType).toBe("scatter")
  })

  it("maps timeAccessor to xAccessor", () => {
    const result = buildRealtimeSwarmChartFrameProps({ data: sampleData })
    expect(result.xAccessor).toBe("time")
  })

  it("maps valueAccessor to yAccessor", () => {
    const result = buildRealtimeSwarmChartFrameProps({ data: sampleData })
    expect(result.yAccessor).toBe("value")
  })

  it("applies default dimensions", () => {
    const result = buildRealtimeSwarmChartFrameProps({ data: [] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("applies default radius and opacity", () => {
    const result = buildRealtimeSwarmChartFrameProps({ data: sampleData })
    expect(result.pointRadius).toBe(5)
    expect(result.pointOpacity).toBe(0.8)
  })

  it("respects custom radius and opacity", () => {
    const result = buildRealtimeSwarmChartFrameProps({
      data: sampleData,
      radius: 8,
      opacity: 0.5,
    })
    expect(result.pointRadius).toBe(8)
    expect(result.pointOpacity).toBe(0.5)
  })
})

describe("RealtimeWaterfallChart config transform", () => {
  it("sets chartType to bar", () => {
    const result = buildRealtimeWaterfallChartFrameProps({ data: sampleData })
    expect(result.chartType).toBe("bar")
  })

  it("maps timeAccessor to xAccessor", () => {
    const result = buildRealtimeWaterfallChartFrameProps({ data: sampleData })
    expect(result.xAccessor).toBe("time")
  })

  it("maps valueAccessor to yAccessor", () => {
    const result = buildRealtimeWaterfallChartFrameProps({ data: sampleData })
    expect(result.yAccessor).toBe("value")
  })

  it("applies default dimensions", () => {
    const result = buildRealtimeWaterfallChartFrameProps({ data: [] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })
})

describe("RealtimeHeatmap config transform", () => {
  it("sets chartType to heatmap", () => {
    const result = buildRealtimeHeatmapFrameProps({ data: sampleData })
    expect(result.chartType).toBe("heatmap")
  })

  it("maps timeAccessor to xAccessor", () => {
    const result = buildRealtimeHeatmapFrameProps({ data: sampleData })
    expect(result.xAccessor).toBe("time")
  })

  it("maps valueAccessor to yAccessor", () => {
    const result = buildRealtimeHeatmapFrameProps({ data: sampleData })
    expect(result.yAccessor).toBe("value")
  })

  it("applies default dimensions", () => {
    const result = buildRealtimeHeatmapFrameProps({ data: [] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("applies default colorScheme", () => {
    const result = buildRealtimeHeatmapFrameProps({ data: [] })
    expect(result.colorScheme).toBe("blues")
  })
})
