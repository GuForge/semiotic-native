import { describe, it, expect } from "vitest"
import { buildChoroplethMapFrameProps } from "../geo/ChoroplethMap"
import { buildProportionalSymbolMapFrameProps } from "../geo/ProportionalSymbolMap"
import { buildFlowMapFrameProps } from "../geo/FlowMap"
import { buildDistanceCartogramFrameProps } from "../geo/DistanceCartogram"

const samplePoints = [
  { lon: -73.9, lat: 40.7, value: 100 },
  { lon: -118.2, lat: 34.0, value: 200 },
  { lon: -87.6, lat: 41.8, value: 150 },
]

const sampleAreas = [
  { type: "Feature", properties: { name: "A", gdp: 500 }, geometry: {} },
  { type: "Feature", properties: { name: "B", gdp: 300 }, geometry: {} },
]

describe("ChoroplethMap config transform", () => {
  it("sets chartType to choropleth", () => {
    const result = buildChoroplethMapFrameProps({ areas: sampleAreas })
    expect(result.chartType).toBe("choropleth")
  })

  it("applies default dimensions", () => {
    const result = buildChoroplethMapFrameProps({})
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("applies default projection", () => {
    const result = buildChoroplethMapFrameProps({})
    expect(result.projection).toBe("equalEarth")
  })

  it("applies default geo margin", () => {
    const result = buildChoroplethMapFrameProps({})
    expect(result.margin).toEqual({ top: 10, right: 10, bottom: 10, left: 10 })
  })

  it("defaults areaOpacity to 1", () => {
    const result = buildChoroplethMapFrameProps({ areas: sampleAreas })
    expect((result as any).areaOpacity).toBe(1)
  })

  it("resolves world-110m to empty array placeholder", () => {
    const result = buildChoroplethMapFrameProps({ areas: "world-110m" })
    expect(result.areas).toEqual([])
  })

  it("passes through GeoJSON areas directly", () => {
    const result = buildChoroplethMapFrameProps({ areas: sampleAreas })
    expect(result.areas).toBe(sampleAreas)
  })

  it("passes through custom projection", () => {
    const result = buildChoroplethMapFrameProps({ projection: "mercator" })
    expect(result.projection).toBe("mercator")
  })

  it("passes through zoomable", () => {
    const result = buildChoroplethMapFrameProps({ zoomable: true })
    expect(result.zoomable).toBe(true)
  })

  it("defaults zoomable to false", () => {
    const result = buildChoroplethMapFrameProps({})
    expect(result.zoomable).toBe(false)
  })
})

describe("ProportionalSymbolMap config transform", () => {
  it("sets chartType to proportional-symbol", () => {
    const result = buildProportionalSymbolMapFrameProps({
      points: samplePoints,
    })
    expect(result.chartType).toBe("proportional-symbol")
  })

  it("applies default dimensions", () => {
    const result = buildProportionalSymbolMapFrameProps({})
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("defaults xAccessor to lon and yAccessor to lat", () => {
    const result = buildProportionalSymbolMapFrameProps({
      points: samplePoints,
    })
    expect(result.xAccessor).toBe("lon")
    expect(result.yAccessor).toBe("lat")
  })

  it("defaults sizeRange to [3, 30]", () => {
    const result = buildProportionalSymbolMapFrameProps({
      points: samplePoints,
      sizeBy: "value",
    })
    expect((result as any).sizeRange).toEqual([3, 30])
  })

  it("passes through custom sizeRange", () => {
    const result = buildProportionalSymbolMapFrameProps({
      points: samplePoints,
      sizeBy: "value",
      sizeRange: [5, 50],
    })
    expect((result as any).sizeRange).toEqual([5, 50])
  })

  it("passes through sizeBy and colorBy", () => {
    const result = buildProportionalSymbolMapFrameProps({
      points: samplePoints,
      sizeBy: "population",
      colorBy: "region",
    })
    expect(result.sizeBy).toBe("population")
    expect(result.colorBy).toBe("region")
  })

  it("passes through optional background areas", () => {
    const result = buildProportionalSymbolMapFrameProps({
      points: samplePoints,
      areas: sampleAreas,
    })
    expect(result.areas).toBe(sampleAreas)
  })

  it("defaults projection to equalEarth", () => {
    const result = buildProportionalSymbolMapFrameProps({})
    expect(result.projection).toBe("equalEarth")
  })
})

describe("FlowMap config transform", () => {
  const sampleFlows = [
    { source: "NYC", target: "LA", value: 100 },
    { source: "LA", target: "CHI", value: 50 },
  ]
  const sampleNodes = [
    { id: "NYC", lon: -73.9, lat: 40.7 },
    { id: "LA", lon: -118.2, lat: 34.0 },
    { id: "CHI", lon: -87.6, lat: 41.8 },
  ]

  it("sets chartType to flow", () => {
    const result = buildFlowMapFrameProps({
      flows: sampleFlows,
      nodes: sampleNodes,
    })
    expect(result.chartType).toBe("flow")
  })

  it("applies default dimensions", () => {
    const result = buildFlowMapFrameProps({})
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("maps nodes to points", () => {
    const result = buildFlowMapFrameProps({
      flows: sampleFlows,
      nodes: sampleNodes,
    })
    expect(result.points).toBe(sampleNodes)
  })

  it("passes through flows", () => {
    const result = buildFlowMapFrameProps({
      flows: sampleFlows,
      nodes: sampleNodes,
    })
    expect(result.flows).toBe(sampleFlows)
  })

  it("defaults edgeOpacity to 0.6", () => {
    const result = buildFlowMapFrameProps({})
    expect((result as any).edgeOpacity).toBe(0.6)
  })

  it("defaults edgeWidthRange to [1, 8]", () => {
    const result = buildFlowMapFrameProps({})
    expect((result as any).edgeWidthRange).toEqual([1, 8])
  })

  it("defaults lineType to geo", () => {
    const result = buildFlowMapFrameProps({})
    expect((result as any).lineType).toBe("geo")
  })

  it("defaults showParticles to false", () => {
    const result = buildFlowMapFrameProps({})
    expect((result as any).showParticles).toBe(false)
  })

  it("defaults nodeIdAccessor to id", () => {
    const result = buildFlowMapFrameProps({})
    expect((result as any).nodeIdAccessor).toBe("id")
  })

  it("defaults valueAccessor to value", () => {
    const result = buildFlowMapFrameProps({})
    expect((result as any).valueAccessor).toBe("value")
  })

  it("passes through custom edgeOpacity", () => {
    const result = buildFlowMapFrameProps({ edgeOpacity: 0.3 })
    expect((result as any).edgeOpacity).toBe(0.3)
  })

  it("passes through lineType line", () => {
    const result = buildFlowMapFrameProps({ lineType: "line" })
    expect((result as any).lineType).toBe("line")
  })
})

describe("DistanceCartogram config transform", () => {
  it("sets chartType to distance-cartogram", () => {
    const result = buildDistanceCartogramFrameProps({
      points: samplePoints,
      center: "NYC",
    })
    expect(result.chartType).toBe("distance-cartogram")
  })

  it("applies default dimensions", () => {
    const result = buildDistanceCartogramFrameProps({})
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("defaults strength to 0.5", () => {
    const result = buildDistanceCartogramFrameProps({
      points: samplePoints,
      center: "NYC",
    })
    expect((result as any).strength).toBe(0.5)
  })

  it("defaults showRings to true", () => {
    const result = buildDistanceCartogramFrameProps({})
    expect((result as any).showRings).toBe(true)
  })

  it("defaults pointRadius to 5", () => {
    const result = buildDistanceCartogramFrameProps({})
    expect((result as any).pointRadius).toBe(5)
  })

  it("defaults costAccessor to cost", () => {
    const result = buildDistanceCartogramFrameProps({})
    expect((result as any).costAccessor).toBe("cost")
  })

  it("passes through center", () => {
    const result = buildDistanceCartogramFrameProps({ center: "LAX" })
    expect((result as any).center).toBe("LAX")
  })

  it("passes through custom strength", () => {
    const result = buildDistanceCartogramFrameProps({ strength: 0.8 })
    expect((result as any).strength).toBe(0.8)
  })

  it("passes through showRings as number array", () => {
    const result = buildDistanceCartogramFrameProps({
      showRings: [100, 200, 500],
    })
    expect((result as any).showRings).toEqual([100, 200, 500])
  })

  it("passes through colorBy", () => {
    const result = buildDistanceCartogramFrameProps({ colorBy: "region" })
    expect(result.colorBy).toBe("region")
  })

  it("defaults xAccessor to lon and yAccessor to lat", () => {
    const result = buildDistanceCartogramFrameProps({})
    expect(result.xAccessor).toBe("lon")
    expect(result.yAccessor).toBe("lat")
  })
})
