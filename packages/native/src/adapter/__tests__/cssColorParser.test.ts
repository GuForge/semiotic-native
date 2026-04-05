import { describe, it, expect } from "vitest"
import { parseCSSColor } from "../cssColorParser"

describe("parseCSSColor", () => {
  it("parses 6-digit hex", () => {
    expect(parseCSSColor("#ff0000")).toEqual([255, 0, 0, 1])
  })

  it("parses 3-digit hex", () => {
    expect(parseCSSColor("#f00")).toEqual([255, 0, 0, 1])
  })

  it("parses 8-digit hex with alpha", () => {
    expect(parseCSSColor("#ff000080")).toEqual([255, 0, 0, 128 / 255])
  })

  it("parses rgb()", () => {
    expect(parseCSSColor("rgb(100, 200, 50)")).toEqual([100, 200, 50, 1])
  })

  it("parses rgba()", () => {
    expect(parseCSSColor("rgba(100, 200, 50, 0.5)")).toEqual([
      100, 200, 50, 0.5,
    ])
  })

  it("parses named colors", () => {
    expect(parseCSSColor("red")).toEqual([255, 0, 0, 1])
    expect(parseCSSColor("blue")).toEqual([0, 0, 255, 1])
    expect(parseCSSColor("white")).toEqual([255, 255, 255, 1])
    expect(parseCSSColor("black")).toEqual([0, 0, 0, 1])
    expect(parseCSSColor("transparent")).toEqual([0, 0, 0, 0])
  })

  it("parses modern rgb with slash alpha", () => {
    expect(parseCSSColor("rgb(100 200 50 / 0.5)")).toEqual([
      100, 200, 50, 0.5,
    ])
  })

  it("returns fallback for invalid input", () => {
    expect(parseCSSColor("not-a-color")).toEqual([0, 0, 0, 1])
  })

  it("handles colors actually used in semiotic renderers", () => {
    // From lineCanvasRenderer default
    expect(parseCSSColor("#007bff")).toEqual([0, 123, 255, 1])
    // From pointCanvasRenderer default
    expect(parseCSSColor("#4e79a7")).toEqual([78, 121, 167, 1])
    // From barFunnelCanvasRenderer shadow
    expect(parseCSSColor("rgba(0,0,0,0.15)")[3]).toBeCloseTo(0.15)
  })
})
