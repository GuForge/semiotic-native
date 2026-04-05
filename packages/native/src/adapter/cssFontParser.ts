export interface ParsedFont {
  size: number
  family: string
  weight: string
  style: string
}

const DEFAULT_FONT: ParsedFont = {
  size: 12, family: "sans-serif", weight: "normal", style: "normal",
}

const WEIGHT_KEYWORDS = new Set([
  "normal", "bold", "bolder", "lighter",
  "100", "200", "300", "400", "500", "600", "700", "800", "900",
])

const STYLE_KEYWORDS = new Set(["normal", "italic", "oblique"])

/**
 * Parse a CSS font shorthand string into structured components.
 * Handles: "[style] [weight] size family"
 */
export function parseCSSFont(font: string): ParsedFont {
  if (!font || typeof font !== "string") return { ...DEFAULT_FONT }
  const trimmed = font.trim()
  if (!trimmed) return { ...DEFAULT_FONT }

  const tokens = trimmed.split(/\s+/)
  let style = "normal"
  let weight = "normal"
  let size = 12
  let family = "sans-serif"
  let i = 0

  // Parse optional style and weight in any order (up to 2 tokens before size)
  for (let pass = 0; pass < 2 && i < tokens.length; pass++) {
    const token = tokens[i]
    if (token.includes("px") || token.includes("em") || token.includes("pt")) break
    if (style === "normal" && token !== "bold" && STYLE_KEYWORDS.has(token)) {
      style = token
      i++
    } else if (weight === "normal" && WEIGHT_KEYWORDS.has(token) && !STYLE_KEYWORDS.has(token)) {
      weight = token
      i++
    } else if (weight === "normal" && WEIGHT_KEYWORDS.has(token) && token === "normal") {
      // "normal" is ambiguous — skip it as it's the default for both
      i++
    } else {
      break
    }
  }

  // Parse size (required — contains px, em, pt, or is numeric)
  if (i < tokens.length) {
    const sizeToken = tokens[i]
    if (sizeToken.endsWith("px")) {
      size = parseFloat(sizeToken)
    } else if (sizeToken.endsWith("em")) {
      size = parseFloat(sizeToken) * 16
    } else if (sizeToken.endsWith("pt")) {
      size = parseFloat(sizeToken) * (4 / 3)
    } else {
      const parsed = parseFloat(sizeToken)
      if (!isNaN(parsed)) size = parsed
    }
    i++
  }

  // Parse family (everything remaining)
  if (i < tokens.length) {
    family = tokens.slice(i).join(" ").replace(/['"]/g, "")
  }

  return { size, family, weight, style }
}
