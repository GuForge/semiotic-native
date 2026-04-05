import { describe, it, expect, vi, beforeEach } from "vitest"

function createMockSkia() {
  const pathOps: string[] = []
  const canvasOps: string[] = []

  const mockPath = {
    moveTo: vi.fn((x: number, y: number) => pathOps.push(`moveTo(${x},${y})`)),
    lineTo: vi.fn((x: number, y: number) => pathOps.push(`lineTo(${x},${y})`)),
    addArc: vi.fn(() => pathOps.push("addArc")),
    close: vi.fn(() => pathOps.push("close")),
    reset: vi.fn(() => { pathOps.length = 0 }),
    addRect: vi.fn(() => pathOps.push("addRect")),
  }

  const mockPaint = {
    setColor: vi.fn(),
    setAlphaf: vi.fn(),
    setStyle: vi.fn(),
    setStrokeWidth: vi.fn(),
    setStrokeCap: vi.fn(),
    setStrokeJoin: vi.fn(),
    setShader: vi.fn(),
    setPathEffect: vi.fn(),
    setMaskFilter: vi.fn(),
  }

  const mockCanvas = {
    save: vi.fn(() => canvasOps.push("save")),
    restore: vi.fn(() => canvasOps.push("restore")),
    drawPath: vi.fn(() => canvasOps.push("drawPath")),
    drawRect: vi.fn(() => canvasOps.push("drawRect")),
    drawText: vi.fn(() => canvasOps.push("drawText")),
    drawImage: vi.fn(() => canvasOps.push("drawImage")),
    clipPath: vi.fn(() => canvasOps.push("clipPath")),
    concat: vi.fn(() => canvasOps.push("concat")),
  }

  const mockFont = { setSize: vi.fn(), getTextWidth: vi.fn(() => 50) }

  const Skia = {
    Path: { Make: vi.fn(() => mockPath) },
    Paint: { Make: vi.fn(() => ({ ...mockPaint })) },
    Color: vi.fn((r: number, g: number, b: number, a: number) => `color(${r},${g},${b},${a})`),
    Font: vi.fn(() => mockFont),
    Matrix: vi.fn((m: number[]) => m),
    Shader: { MakeLinearGradient: vi.fn(() => "gradient-shader") },
    PathEffect: { MakeDash: vi.fn(() => "dash-effect") },
    MaskFilter: { MakeBlur: vi.fn(() => "blur-filter") },
  }

  return { Skia, mockCanvas, mockPaint, mockPath, mockFont, pathOps, canvasOps }
}

describe("SkiaCanvasContext", () => {
  let ctx: any
  let mocks: ReturnType<typeof createMockSkia>

  beforeEach(async () => {
    mocks = createMockSkia()
    const { SkiaCanvasContext } = await import("../SkiaCanvasContext")
    ctx = new SkiaCanvasContext(mocks.mockCanvas, mocks.Skia)
  })

  it("save/restore delegates to Skia canvas", () => {
    ctx.save()
    ctx.restore()
    expect(mocks.canvasOps).toEqual(["save", "restore"])
  })

  it("save/restore preserves and restores style state", () => {
    ctx.globalAlpha = 0.5
    ctx.save()
    ctx.globalAlpha = 0.2
    expect(ctx.globalAlpha).toBe(0.2)
    ctx.restore()
    expect(ctx.globalAlpha).toBe(0.5)
  })

  it("beginPath/moveTo/lineTo/stroke dispatches drawPath", () => {
    ctx.strokeStyle = "#ff0000"
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(10, 20)
    ctx.lineTo(30, 40)
    ctx.stroke()
    expect(mocks.mockPath.moveTo).toHaveBeenCalledWith(10, 20)
    expect(mocks.mockPath.lineTo).toHaveBeenCalledWith(30, 40)
    expect(mocks.canvasOps).toContain("drawPath")
  })

  it("arc calls addArc on path", () => {
    ctx.beginPath()
    ctx.arc(50, 50, 25, 0, Math.PI * 2)
    ctx.fill()
    expect(mocks.mockPath.addArc).toHaveBeenCalled()
    expect(mocks.canvasOps).toContain("drawPath")
  })

  it("fillRect delegates to canvas.drawRect", () => {
    ctx.fillStyle = "#00ff00"
    ctx.fillRect(10, 20, 100, 50)
    expect(mocks.mockCanvas.drawRect).toHaveBeenCalled()
  })

  it("strokeRect delegates to canvas.drawRect with stroke paint", () => {
    ctx.strokeStyle = "#0000ff"
    ctx.lineWidth = 3
    ctx.strokeRect(10, 20, 100, 50)
    expect(mocks.mockCanvas.drawRect).toHaveBeenCalled()
  })

  it("createLinearGradient returns adapter with addColorStop", () => {
    const grad = ctx.createLinearGradient(0, 0, 100, 0)
    expect(grad).toBeDefined()
    expect(typeof grad.addColorStop).toBe("function")
    grad.addColorStop(0, "red")
    grad.addColorStop(1, "blue")
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 100, 50)
    expect(mocks.mockCanvas.drawRect).toHaveBeenCalled()
  })

  it("setLineDash stores dash pattern", () => {
    ctx.setLineDash([5, 3])
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(100, 0)
    ctx.stroke()
    expect(mocks.canvasOps).toContain("drawPath")
  })

  it("clip delegates to canvas.clipPath", () => {
    ctx.beginPath()
    ctx.rect(0, 0, 50, 50)
    ctx.clip()
    expect(mocks.canvasOps).toContain("clipPath")
  })

  it("fillText delegates to canvas.drawText", () => {
    ctx.font = "14px sans-serif"
    ctx.fillStyle = "#333"
    ctx.fillText("hello", 10, 20)
    expect(mocks.canvasOps).toContain("drawText")
  })

  it("translate calls canvas.concat with translation matrix", () => {
    ctx.translate(10, 20)
    expect(mocks.mockCanvas.concat).toHaveBeenCalled()
    expect(mocks.Skia.Matrix).toHaveBeenCalledWith([1, 0, 10, 0, 1, 20, 0, 0, 1])
  })

  it("closePath calls path.close", () => {
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(100, 0)
    ctx.lineTo(100, 100)
    ctx.closePath()
    expect(mocks.mockPath.close).toHaveBeenCalled()
  })
})
