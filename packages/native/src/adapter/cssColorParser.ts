/** RGBA tuple: [r, g, b, a] where r/g/b are 0-255 and a is 0-1 */
export type RGBA = [number, number, number, number]

const NAMED_COLORS: Record<string, RGBA> = {
  transparent: [0, 0, 0, 0],
  black: [0, 0, 0, 1],
  white: [255, 255, 255, 1],
  red: [255, 0, 0, 1],
  green: [0, 128, 0, 1],
  blue: [0, 0, 255, 1],
  yellow: [255, 255, 0, 1],
  cyan: [0, 255, 255, 1],
  magenta: [255, 0, 255, 1],
  orange: [255, 165, 0, 1],
  purple: [128, 0, 128, 1],
  pink: [255, 192, 203, 1],
  gray: [128, 128, 128, 1],
  grey: [128, 128, 128, 1],
  lime: [0, 255, 0, 1],
  navy: [0, 0, 128, 1],
  teal: [0, 128, 128, 1],
  maroon: [128, 0, 0, 1],
  olive: [128, 128, 0, 1],
  aqua: [0, 255, 255, 1],
  silver: [192, 192, 192, 1],
  coral: [255, 127, 80, 1],
  salmon: [250, 128, 114, 1],
  tomato: [255, 99, 71, 1],
  gold: [255, 215, 0, 1],
  steelblue: [70, 130, 180, 1],
  dodgerblue: [30, 144, 255, 1],
  crimson: [220, 20, 60, 1],
  indigo: [75, 0, 130, 1],
}

const FALLBACK: RGBA = [0, 0, 0, 1]

/**
 * Parse a CSS color string into [r, g, b, a].
 * Supports: #hex (3/4/6/8), rgb(), rgba(), named colors, modern rgb with slash alpha.
 */
export function parseCSSColor(color: string): RGBA {
  if (!color || typeof color !== "string") return [...FALLBACK] as RGBA
  const trimmed = color.trim().toLowerCase()

  if (NAMED_COLORS[trimmed]) return [...NAMED_COLORS[trimmed]] as RGBA
  if (trimmed.startsWith("#")) return parseHex(trimmed)
  if (trimmed.startsWith("rgb")) return parseRGB(trimmed)

  return [...FALLBACK] as RGBA
}

function parseHex(hex: string): RGBA {
  const h = hex.slice(1)
  if (h.length === 3) {
    return [
      parseInt(h[0] + h[0], 16),
      parseInt(h[1] + h[1], 16),
      parseInt(h[2] + h[2], 16),
      1,
    ]
  }
  if (h.length === 4) {
    return [
      parseInt(h[0] + h[0], 16),
      parseInt(h[1] + h[1], 16),
      parseInt(h[2] + h[2], 16),
      parseInt(h[3] + h[3], 16) / 255,
    ]
  }
  if (h.length === 6) {
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
      1,
    ]
  }
  if (h.length === 8) {
    return [
      parseInt(h.slice(0, 2), 16),
      parseInt(h.slice(2, 4), 16),
      parseInt(h.slice(4, 6), 16),
      parseInt(h.slice(6, 8), 16) / 255,
    ]
  }
  return [...FALLBACK] as RGBA
}

function parseRGB(str: string): RGBA {
  const nums = str.replace(/rgba?\s*\(/, "").replace(")", "")
  if (nums.includes("/")) {
    const [colorPart, alphaPart] = nums.split("/")
    const parts = colorPart.trim().split(/[\s,]+/).map(Number)
    const a = parseFloat(alphaPart.trim())
    return [parts[0], parts[1], parts[2], a]
  }
  const parts = nums.split(/[\s,]+/).map((s) => parseFloat(s.trim()))
  return [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0, parts[3] ?? 1]
}
