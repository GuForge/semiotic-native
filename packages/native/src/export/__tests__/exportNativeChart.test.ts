import { describe, it, expect } from "vitest"
import { exportChartAsSVG } from "../exportNativeChart"

describe("exportChartAsSVG", () => {
  it("generates valid SVG for line nodes", () => {
    const scene = [{ type: "line", path: [[0, 0], [100, 50], [200, 25]], style: { stroke: "#ff0000", strokeWidth: 2 } }]
    const svg = exportChartAsSVG(scene, 300, 200, { top: 10, right: 10, bottom: 10, left: 10 })
    expect(svg).toContain("<svg")
    expect(svg).toContain("</svg>")
    expect(svg).toContain('stroke="#ff0000"')
    expect(svg).toContain("M0,0 L100,50 L200,25")
  })

  it("generates SVG for point nodes", () => {
    const scene = [{ type: "point", x: 50, y: 60, r: 5, style: { fill: "#00ff00" } }]
    const svg = exportChartAsSVG(scene, 200, 200, { top: 0, right: 0, bottom: 0, left: 0 })
    expect(svg).toContain('<circle cx="50" cy="60" r="5"')
  })

  it("generates SVG for rect nodes", () => {
    const scene = [{ type: "rect", x: 10, y: 20, w: 80, h: 40, style: { fill: "#0000ff" } }]
    const svg = exportChartAsSVG(scene, 200, 200, { top: 0, right: 0, bottom: 0, left: 0 })
    expect(svg).toContain('<rect x="10" y="20" width="80" height="40"')
  })

  it("handles empty scene", () => {
    const svg = exportChartAsSVG([], 200, 200, { top: 0, right: 0, bottom: 0, left: 0 })
    expect(svg).toContain("<svg")
    expect(svg).toContain("</svg>")
  })
})
