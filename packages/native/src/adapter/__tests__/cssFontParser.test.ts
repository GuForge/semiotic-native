import { describe, it, expect } from "vitest"
import { parseCSSFont } from "../cssFontParser"

describe("parseCSSFont", () => {
  it("parses simple font: '14px sans-serif'", () => {
    expect(parseCSSFont("14px sans-serif")).toEqual({
      size: 14, family: "sans-serif", weight: "normal", style: "normal",
    })
  })

  it("parses bold font: 'bold 16px Arial'", () => {
    expect(parseCSSFont("bold 16px Arial")).toEqual({
      size: 16, family: "Arial", weight: "bold", style: "normal",
    })
  })

  it("parses italic font: 'italic 12px Helvetica'", () => {
    expect(parseCSSFont("italic 12px Helvetica")).toEqual({
      size: 12, family: "Helvetica", weight: "normal", style: "italic",
    })
  })

  it("parses numeric weight: '600 14px system-ui'", () => {
    expect(parseCSSFont("600 14px system-ui")).toEqual({
      size: 14, family: "system-ui", weight: "600", style: "normal",
    })
  })

  it("parses bold italic: 'bold italic 18px Georgia'", () => {
    expect(parseCSSFont("bold italic 18px Georgia")).toEqual({
      size: 18, family: "Georgia", weight: "bold", style: "italic",
    })
  })

  it("handles em units (1em = 16px)", () => {
    expect(parseCSSFont("1.5em monospace")).toEqual({
      size: 24, family: "monospace", weight: "normal", style: "normal",
    })
  })

  it("returns defaults for empty string", () => {
    expect(parseCSSFont("")).toEqual({
      size: 12, family: "sans-serif", weight: "normal", style: "normal",
    })
  })

  it("handles fonts used by semiotic renderers", () => {
    // heatmapCanvasRenderer uses font like "11px sans-serif"
    expect(parseCSSFont("11px sans-serif").size).toBe(11)
    // Default canvas font
    expect(parseCSSFont("10px sans-serif").size).toBe(10)
  })
})
