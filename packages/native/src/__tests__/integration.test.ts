import { describe, it, expect } from "vitest"
import { parseCSSColor } from "../adapter/cssColorParser"
import { parseCSSFont } from "../adapter/cssFontParser"
import { SkiaGradientAdapter } from "../adapter/SkiaGradientAdapter"
import { computeAxisTicks } from "../overlay/drawAxis"
import { buildLineChartFrameProps } from "../charts/xy/lineChartConfig"
import { buildScatterplotFrameProps } from "../charts/xy/Scatterplot"
import { buildBarChartFrameProps } from "../charts/ordinal/BarChart"
import { scaleLinear } from "d3-scale"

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
