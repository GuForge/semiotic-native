import { describe, it, expect } from "vitest"
import { computeAxisTicks } from "../drawAxis"
import { scaleLinear } from "d3-scale"

describe("computeAxisTicks", () => {
  it("generates ticks from a linear scale", () => {
    const scale = scaleLinear().domain([0, 100]).range([0, 500])
    const ticks = computeAxisTicks(scale, { orient: "bottom", tickCount: 5 })
    expect(ticks.length).toBeGreaterThanOrEqual(3)
    expect(ticks[0]).toHaveProperty("position")
    expect(ticks[0]).toHaveProperty("label")
    expect(ticks[0]).toHaveProperty("value")
  })

  it("deduplicates adjacent identical labels", () => {
    const scale = scaleLinear().domain([0, 10]).range([0, 100])
    const format = () => "same"
    const ticks = computeAxisTicks(scale, { orient: "bottom", tickCount: 5, tickFormat: format })
    expect(ticks.length).toBe(1)
  })

  it("includes max tick when includeMax is true", () => {
    const scale = scaleLinear().domain([0, 97]).range([0, 500])
    const ticks = computeAxisTicks(scale, { orient: "bottom", tickCount: 5, includeMax: true })
    const values = ticks.map(t => t.value)
    expect(values).toContain(97)
  })

  it("positions are numbers within scale range", () => {
    const scale = scaleLinear().domain([0, 100]).range([0, 500])
    const ticks = computeAxisTicks(scale, { orient: "left", tickCount: 5 })
    for (const tick of ticks) {
      expect(typeof tick.position).toBe("number")
      expect(tick.position).toBeGreaterThanOrEqual(0)
      expect(tick.position).toBeLessThanOrEqual(500)
    }
  })
})
