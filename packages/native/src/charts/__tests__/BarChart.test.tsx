import { describe, it, expect } from "vitest"
import { buildBarChartFrameProps } from "../ordinal/BarChart"

describe("BarChart config transform", () => {
  it("maps BarChart props to NativeXYFrame props", () => {
    const result = buildBarChartFrameProps({
      data: [
        { category: "A", value: 10 },
        { category: "B", value: 20 },
      ],
      categoryAccessor: "category",
      valueAccessor: "value",
    })
    expect(result.chartType).toBe("bar")
    expect(result.data).toHaveLength(2)
    expect(result.xAccessor).toBe("category")
    expect(result.yAccessor).toBe("value")
  })

  it("applies default dimensions", () => {
    const result = buildBarChartFrameProps({
      data: [{ category: "A", value: 10 }],
    })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
    expect(result.chartType).toBe("bar")
  })

  it("flips axes for horizontal orientation", () => {
    const result = buildBarChartFrameProps({
      data: [],
      categoryAccessor: "cat",
      valueAccessor: "val",
      orientation: "horizontal",
    })
    expect(result.xAccessor).toBe("val")
    expect(result.yAccessor).toBe("cat")
  })
})
