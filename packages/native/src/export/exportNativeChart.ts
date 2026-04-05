/**
 * Export a chart rendered on Skia canvas as PNG (base64) or SVG string.
 */
export interface ExportOptions {
  format: "png" | "svg"
  quality?: number  // 0-1 for PNG, default 0.92
}

/**
 * Export chart as PNG base64 string from a Skia canvas ref.
 * Call with the Skia canvas ref obtained from the NativeFrame.
 */
export function exportChartAsPNG(skiaCanvasRef: any, options?: { quality?: number }): string | null {
  if (!skiaCanvasRef?.current?.makeImageSnapshot) return null

  const image = skiaCanvasRef.current.makeImageSnapshot()
  if (!image) return null

  const quality = Math.round((options?.quality ?? 0.92) * 100)
  return image.encodeToBase64(0, quality) // 0 = PNG format
}

/**
 * Export chart scene as SVG string.
 * Takes scene nodes and converts to SVG markup.
 */
export function exportChartAsSVG(
  scene: any[],
  width: number,
  height: number,
  margin: { top: number; right: number; bottom: number; left: number }
): string {
  const svgParts: string[] = []
  svgParts.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`)
  svgParts.push(`<g transform="translate(${margin.left},${margin.top})">`)

  for (const node of scene) {
    switch (node.type) {
      case "line":
        if (node.path && node.path.length >= 2) {
          const d = node.path.map((p: number[], i: number) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ")
          svgParts.push(`<path d="${d}" fill="none" stroke="${node.style?.stroke || "#007bff"}" stroke-width="${node.style?.strokeWidth || 2}" opacity="${node.style?.opacity ?? 1}" />`)
        }
        break
      case "point":
        svgParts.push(`<circle cx="${node.x}" cy="${node.y}" r="${node.r || 5}" fill="${node.style?.fill || "#4e79a7"}" opacity="${node.style?.opacity ?? 1}" />`)
        break
      case "rect":
        svgParts.push(`<rect x="${node.x}" y="${node.y}" width="${node.w}" height="${node.h}" fill="${node.style?.fill || "#007bff"}" opacity="${node.style?.opacity ?? 1}" />`)
        break
      case "area":
        if (node.topPath && node.bottomPath) {
          const top = node.topPath.map((p: number[], i: number) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ")
          const bottom = [...node.bottomPath].reverse().map((p: number[]) => `L${p[0]},${p[1]}`).join(" ")
          svgParts.push(`<path d="${top} ${bottom} Z" fill="${node.style?.fill || "#4e79a7"}" opacity="${node.style?.fillOpacity ?? 0.7}" />`)
        }
        break
    }
  }

  svgParts.push("</g></svg>")
  return svgParts.join("\n")
}
