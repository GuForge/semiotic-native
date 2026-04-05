import { describe, it, expect, vi } from "vitest"
import { drawLegend } from "../drawLegend"

function createMockCtx() {
  return {
    save: vi.fn(),
    restore: vi.fn(),
    fillRect: vi.fn(),
    fillText: vi.fn(),
    fillStyle: "",
    font: "",
    textAlign: "",
    textBaseline: "",
  }
}

describe("drawLegend", () => {
  it("returns hit areas for each legend item", () => {
    const ctx = createMockCtx()
    const hitAreas = drawLegend(ctx, {
      items: [
        { label: "Series A", color: "#ff0000" },
        { label: "Series B", color: "#00ff00" },
      ],
      position: "bottom",
    }, 500, 300)

    expect(hitAreas).toHaveLength(2)
    expect(hitAreas[0].label).toBe("Series A")
    expect(hitAreas[1].label).toBe("Series B")
  })

  it("draws color swatches and labels", () => {
    const ctx = createMockCtx()
    drawLegend(ctx, {
      items: [{ label: "A", color: "red" }],
      position: "right",
    }, 500, 300)

    expect(ctx.fillRect).toHaveBeenCalled()
    expect(ctx.fillText).toHaveBeenCalledWith("A", expect.any(Number), expect.any(Number))
  })

  it("returns empty array for no items", () => {
    const ctx = createMockCtx()
    const hitAreas = drawLegend(ctx, { items: [], position: "top" }, 500, 300)
    expect(hitAreas).toEqual([])
  })

  it("horizontal layout positions items left to right", () => {
    const ctx = createMockCtx()
    const hitAreas = drawLegend(ctx, {
      items: [
        { label: "X", color: "#f00" },
        { label: "Y", color: "#0f0" },
      ],
      position: "bottom",
    }, 500, 300)

    expect(hitAreas[1].x).toBeGreaterThan(hitAreas[0].x)
  })

  it("vertical layout positions items top to bottom", () => {
    const ctx = createMockCtx()
    const hitAreas = drawLegend(ctx, {
      items: [
        { label: "X", color: "#f00" },
        { label: "Y", color: "#0f0" },
      ],
      position: "right",
    }, 500, 300)

    expect(hitAreas[1].y).toBeGreaterThan(hitAreas[0].y)
  })
})
