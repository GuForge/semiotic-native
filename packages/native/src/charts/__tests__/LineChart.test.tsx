import { describe, it, expect } from "vitest"
import { buildLineChartFrameProps } from "../xy/lineChartConfig"

describe("LineChart config transform", () => {
  it("maps LineChart props to NativeXYFrame props", () => {
    const result = buildLineChartFrameProps({
      data: [
        { x: 1, y: 10 },
        { x: 2, y: 20 },
        { x: 3, y: 15 },
      ],
      xAccessor: "x",
      yAccessor: "y",
      colorBy: "series",
      width: 500,
      height: 300,
    })

    expect(result.chartType).toBe("line")
    expect(result.data).toHaveLength(3)
    expect(result.xAccessor).toBe("x")
    expect(result.yAccessor).toBe("y")
    expect(result.width).toBe(500)
    expect(result.height).toBe(300)
  })

  it("applies default values", () => {
    const result = buildLineChartFrameProps({
      data: [{ x: 1, y: 10 }],
    })

    expect(result.chartType).toBe("line")
    expect(result.xAccessor).toBe("x")
    expect(result.yAccessor).toBe("y")
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
    expect(result.showGrid).toBe(false)
    expect(result.showAxes).toBe(true)
    expect(result.hoverRadius).toBe(30)
  })

  it("passes through custom margin", () => {
    const margin = { top: 10, right: 10, bottom: 30, left: 60 }
    const result = buildLineChartFrameProps({ data: [], margin })
    expect(result.margin).toEqual(margin)
  })

  it("passes through callbacks", () => {
    const onClick = () => {}
    const onObservation = () => {}
    const result = buildLineChartFrameProps({ data: [], onClick, onObservation })
    expect(result.onClick).toBe(onClick)
    expect(result.onObservation).toBe(onObservation)
  })
})
