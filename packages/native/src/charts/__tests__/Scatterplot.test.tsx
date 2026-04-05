import { describe, it, expect } from "vitest"
import { buildScatterplotFrameProps } from "../xy/Scatterplot"

describe("Scatterplot config transform", () => {
  it("maps Scatterplot props to NativeXYFrame scatter type", () => {
    const result = buildScatterplotFrameProps({
      data: [
        { x: 1, y: 10 },
        { x: 2, y: 20 },
      ],
      xAccessor: "x",
      yAccessor: "y",
    })
    expect(result.chartType).toBe("scatter")
    expect(result.xAccessor).toBe("x")
    expect(result.yAccessor).toBe("y")
  })

  it("applies defaults", () => {
    const result = buildScatterplotFrameProps({ data: [] })
    expect(result.chartType).toBe("scatter")
    expect(result.xAccessor).toBe("x")
    expect(result.yAccessor).toBe("y")
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })

  it("passes through colorBy", () => {
    const result = buildScatterplotFrameProps({
      data: [],
      colorBy: "group",
    })
    expect(result.colorBy).toBe("group")
  })
})
