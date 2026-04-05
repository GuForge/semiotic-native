import { describe, it, expect } from "vitest"
import { describeDataPoint } from "../announceUtils"

describe("describeDataPoint", () => {
  it("describes object datum", () => {
    expect(describeDataPoint({ x: 1, y: 10, name: "test" })).toBe("x: 1, y: 10, name: test")
  })

  it("describes with specific fields", () => {
    expect(describeDataPoint({ x: 1, y: 10, z: 5 }, ["x", "y"])).toBe("x: 1, y: 10")
  })

  it("handles null datum", () => {
    expect(describeDataPoint(null)).toBe("")
  })

  it("skips null values", () => {
    expect(describeDataPoint({ a: 1, b: null, c: 3 })).toBe("a: 1, c: 3")
  })
})
