# React Native Skia Support — Phase 1 MVP

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver a working `@semiotic/native` package with SkiaCanvasContext adapter and 3 representative HOC charts (LineChart, BarChart, Scatterplot) rendering on React Native via `@shopify/react-native-skia`.

**Architecture:** Extract platform-agnostic core from `semiotic` as `semiotic/core` entry point. Build a `SkiaCanvasContext` class that implements the Canvas 2D API subset used by existing renderers. Wrap Skia `<Canvas>` + `react-native-gesture-handler` in NativeFrame components. HOCs reuse shared hooks from core and render via NativeFrame instead of StreamFrame.

**Tech Stack:** TypeScript, React Native, @shopify/react-native-skia, react-native-gesture-handler, d3-scale, d3-shape, Vitest

**Spec:** `docs/superpowers/specs/2026-04-05-react-native-skia-support-design.md`

---

## File Map

### Changes to `semiotic` (existing package)

| Action | File | Responsibility |
|--------|------|---------------|
| Create | `src/components/semiotic-core.ts` | New entry point re-exporting platform-agnostic modules |
| Modify | `package.json` | Add `"./core"` exports field |
| Modify | `scripts/build.mjs` | Add `core` to build entry points |

### New package: `@semiotic/native`

| File | Responsibility |
|------|---------------|
| `packages/native/package.json` | Package manifest with peer deps |
| `packages/native/tsconfig.json` | TypeScript config |
| `packages/native/src/index.ts` | Main entry point |
| `packages/native/src/adapter/SkiaCanvasContext.ts` | Canvas 2D → Skia adapter (core class) |
| `packages/native/src/adapter/cssColorParser.ts` | CSS color string → Skia Color |
| `packages/native/src/adapter/cssFontParser.ts` | CSS font shorthand → {size, family, weight} |
| `packages/native/src/adapter/SkiaGradientAdapter.ts` | CanvasGradient → Skia Shader |
| `packages/native/src/adapter/__tests__/SkiaCanvasContext.test.ts` | Adapter unit tests |
| `packages/native/src/adapter/__tests__/cssColorParser.test.ts` | Color parser tests |
| `packages/native/src/adapter/__tests__/cssFontParser.test.ts` | Font parser tests |
| `packages/native/src/frames/NativeFrame.tsx` | Generic Skia Canvas + gesture shell |
| `packages/native/src/frames/NativeXYFrame.tsx` | XY-specific frame (renderer dispatch + pipeline) |
| `packages/native/src/frames/useGestureHandlers.ts` | Gesture → hit testing hook |
| `packages/native/src/frames/__tests__/NativeXYFrame.test.tsx` | Frame component tests |
| `packages/native/src/overlay/drawAxis.ts` | Axis tick/label drawing via SkiaCanvasContext |
| `packages/native/src/overlay/drawGrid.ts` | Grid line drawing |
| `packages/native/src/overlay/__tests__/drawAxis.test.ts` | Axis drawing tests |
| `packages/native/src/charts/xy/LineChart.tsx` | RN LineChart HOC |
| `packages/native/src/charts/xy/Scatterplot.tsx` | RN Scatterplot HOC |
| `packages/native/src/charts/ordinal/BarChart.tsx` | RN BarChart HOC |
| `packages/native/src/charts/__tests__/LineChart.test.tsx` | LineChart tests |
| `packages/native/src/charts/__tests__/BarChart.test.tsx` | BarChart tests |
| `packages/native/src/charts/__tests__/Scatterplot.test.tsx` | Scatterplot tests |

---

### Task 1: Extract `semiotic/core` Entry Point

**Files:**
- Create: `src/components/semiotic-core.ts`
- Modify: `package.json`
- Modify: `scripts/build.mjs`

- [ ] **Step 1: Create the core entry file**

```typescript
// src/components/semiotic-core.ts

// ── Scene graph types ─────────────────────────────────────────────────
export type {
  SceneNode,
  LineSceneNode,
  AreaSceneNode,
  PointSceneNode,
  RectSceneNode,
  HeatcellSceneNode,
  CandlestickSceneNode,
  Style,
  StreamScales,
  StreamLayout,
  StreamChartType,
  CurveType,
  DecayConfig,
  PulseConfig,
  TransitionConfig,
  StalenessConfig,
} from "./stream/types"

// ── Scene graph builders ──────────────────────────────────────────────
export {
  buildLineNode,
  buildAreaNode,
  buildPointNode,
  buildRectNode,
  buildHeatcellNode,
} from "./stream/SceneGraph"

// ── Pipeline ──────────────────────────────────────────────────────────
export { PipelineStore } from "./stream/PipelineStore"
export type { PipelineConfig } from "./stream/PipelineStore"

// ── Data structures ───────────────────────────────────────────────────
export { RingBuffer } from "../realtime/RingBuffer"
export { IncrementalExtent } from "../realtime/IncrementalExtent"

// ── Hit testing (math-only) ───────────────────────────────────────────
export { findNearestNode } from "./stream/CanvasHitTester"
export type { HitResult } from "./stream/CanvasHitTester"

// ── Canvas renderers ──────────────────────────────────────────────────
export type { StreamRendererFn } from "./stream/renderers/types"
export { lineCanvasRenderer } from "./stream/renderers/lineCanvasRenderer"
export { areaCanvasRenderer } from "./stream/renderers/areaCanvasRenderer"
export { pointCanvasRenderer } from "./stream/renderers/pointCanvasRenderer"
export { barCanvasRenderer } from "./stream/renderers/barCanvasRenderer"
export { heatmapCanvasRenderer } from "./stream/renderers/heatmapCanvasRenderer"
export { swarmCanvasRenderer } from "./stream/renderers/swarmCanvasRenderer"
export { waterfallCanvasRenderer } from "./stream/renderers/waterfallCanvasRenderer"
export { candlestickCanvasRenderer } from "./stream/renderers/candlestickCanvasRenderer"
export { wedgeCanvasRenderer } from "./stream/renderers/wedgeCanvasRenderer"
export { boxplotCanvasRenderer } from "./stream/renderers/boxplotCanvasRenderer"
export { violinCanvasRenderer } from "./stream/renderers/violinCanvasRenderer"
export { barFunnelCanvasRenderer } from "./stream/renderers/barFunnelCanvasRenderer"
export { trapezoidCanvasRenderer } from "./stream/renderers/trapezoidCanvasRenderer"
export { connectorCanvasRenderer } from "./stream/renderers/connectorCanvasRenderer"
export { networkCircleRenderer } from "./stream/renderers/networkCircleRenderer"
export { networkEdgeRenderer } from "./stream/renderers/networkEdgeRenderer"
export { networkArcRenderer } from "./stream/renderers/networkArcRenderer"
export { networkRectRenderer } from "./stream/renderers/networkRectRenderer"
export { networkParticleRenderer } from "./stream/renderers/networkParticleRenderer"
export { geoCanvasRenderer } from "./stream/renderers/geoCanvasRenderer"

// ── Shared HOC hooks ──────────────────────────────────────────────────
export {
  useColorScale,
  useChartSelection,
  useChartLegendAndMargin,
  useChartMode,
  useLegendInteraction,
  DEFAULT_COLOR,
  getCrosshairProps,
} from "./charts/shared/hooks"
export type { LegendInteractionMode } from "./charts/shared/hooks"

export { getColor } from "./charts/shared/colorUtils"
export { normalizeTooltip } from "../Tooltip/Tooltip"
export { buildDefaultTooltip, accessorName } from "./charts/shared/tooltipUtils"
export { wrapStyleWithSelection } from "./charts/shared/selectionUtils"
export { validateArrayData } from "./charts/shared/validateChartData"
export { SafeRender, warnMissingField, renderEmptyState, renderLoadingState } from "./charts/shared/withChartWrapper"

// ── Shared types ──────────────────────────────────────────────────────
export type { BaseChartProps, AxisConfig, ChartAccessor } from "./charts/shared/types"

// ── Theme ─────────────────────────────────────────────────────────────
export { LIGHT_THEME, DARK_THEME, HIGH_CONTRAST_THEME } from "./themes"
export { resolveThemePreset, THEME_PRESETS } from "./themes"
export type { SemioticTheme } from "./themes"

// ── Coordinated views ─────────────────────────────────────────────────
export { LinkedCharts } from "./LinkedCharts"
export { CategoryColorProvider, useCategoryColors } from "./CategoryColors"
```

- [ ] **Step 2: Add exports field to package.json**

In `package.json`, add to the `"exports"` object:

```json
"./core": {
  "import": "./dist/core/semiotic-core.module.min.js",
  "require": "./dist/core/semiotic-core.min.js",
  "types": "./dist/core/semiotic-core.d.ts"
}
```

- [ ] **Step 3: Add core entry to build script**

In `scripts/build.mjs`, add `"core"` to the entry points array. Find the section that defines input/output mappings and add:

```javascript
{
  input: "src/components/semiotic-core.ts",
  output: [
    { file: "dist/core/semiotic-core.min.js", format: "cjs" },
    { file: "dist/core/semiotic-core.module.min.js", format: "es" },
  ],
}
```

- [ ] **Step 4: Verify the build compiles**

Run: `npm run build`
Expected: Build succeeds with new `dist/core/` output files.

- [ ] **Step 5: Verify core imports resolve**

Create a temporary test:

```bash
node -e "const core = require('./dist/core/semiotic-core.min.js'); console.log(Object.keys(core).length, 'exports'); console.log('PipelineStore:', typeof core.PipelineStore); console.log('lineCanvasRenderer:', typeof core.lineCanvasRenderer); console.log('findNearestNode:', typeof core.findNearestNode)"
```

Expected: All exports present and correctly typed.

- [ ] **Step 6: Commit**

```bash
git add src/components/semiotic-core.ts package.json scripts/build.mjs
git commit -m "feat: add semiotic/core entry point for platform-agnostic module extraction"
```

---

### Task 2: Scaffold `@semiotic/native` Package

**Files:**
- Create: `packages/native/package.json`
- Create: `packages/native/tsconfig.json`
- Create: `packages/native/src/index.ts`

- [ ] **Step 1: Create package directory**

```bash
mkdir -p packages/native/src
```

- [ ] **Step 2: Create package.json**

```json
{
  "name": "@semiotic/native",
  "version": "0.1.0",
  "description": "React Native chart components powered by Semiotic and Skia",
  "main": "src/index.ts",
  "types": "src/index.ts",
  "exports": {
    ".": "./src/index.ts"
  },
  "peerDependencies": {
    "react": ">=18.0.0",
    "react-native": ">=0.71.0",
    "@shopify/react-native-skia": ">=1.0.0",
    "react-native-gesture-handler": ">=2.12.0",
    "semiotic": ">=3.2.0"
  },
  "dependencies": {
    "d3-scale": "^4.0.0",
    "d3-shape": "^3.0.0",
    "d3-array": "^3.0.0"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "vitest": "^1.6.0",
    "@shopify/react-native-skia": "^1.0.0",
    "react-native-gesture-handler": "^2.16.0",
    "react": "^18.2.0",
    "react-native": "^0.74.0"
  },
  "scripts": {
    "test": "vitest run",
    "test:watch": "vitest",
    "typecheck": "tsc --noEmit"
  }
}
```

- [ ] **Step 3: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2020"],
    "jsx": "react-jsx",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "declaration": true,
    "outDir": "lib",
    "rootDir": "src",
    "types": ["react-native"]
  },
  "include": ["src"],
  "exclude": ["**/__tests__/**", "**/*.test.*"]
}
```

- [ ] **Step 4: Create placeholder entry point**

```typescript
// packages/native/src/index.ts
export const VERSION = "0.1.0"
```

- [ ] **Step 5: Verify TypeScript compiles**

Run: `cd packages/native && npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 6: Commit**

```bash
git add packages/native/
git commit -m "feat: scaffold @semiotic/native package"
```

---

### Task 3: CSS Color Parser

**Files:**
- Create: `packages/native/src/adapter/cssColorParser.ts`
- Create: `packages/native/src/adapter/__tests__/cssColorParser.test.ts`

- [ ] **Step 1: Write failing tests for color parsing**

```typescript
// packages/native/src/adapter/__tests__/cssColorParser.test.ts
import { describe, it, expect } from "vitest"
import { parseCSSColor } from "../cssColorParser"

describe("parseCSSColor", () => {
  it("parses 6-digit hex", () => {
    expect(parseCSSColor("#ff0000")).toEqual([255, 0, 0, 1])
  })

  it("parses 3-digit hex", () => {
    expect(parseCSSColor("#f00")).toEqual([255, 0, 0, 1])
  })

  it("parses 8-digit hex with alpha", () => {
    expect(parseCSSColor("#ff000080")).toEqual([255, 0, 0, 128 / 255])
  })

  it("parses rgb()", () => {
    expect(parseCSSColor("rgb(100, 200, 50)")).toEqual([100, 200, 50, 1])
  })

  it("parses rgba()", () => {
    expect(parseCSSColor("rgba(100, 200, 50, 0.5)")).toEqual([100, 200, 50, 0.5])
  })

  it("parses named colors", () => {
    expect(parseCSSColor("red")).toEqual([255, 0, 0, 1])
    expect(parseCSSColor("blue")).toEqual([0, 0, 255, 1])
    expect(parseCSSColor("white")).toEqual([255, 255, 255, 1])
    expect(parseCSSColor("black")).toEqual([0, 0, 0, 1])
    expect(parseCSSColor("transparent")).toEqual([0, 0, 0, 0])
  })

  it("parses modern rgb with slash alpha", () => {
    expect(parseCSSColor("rgb(100 200 50 / 0.5)")).toEqual([100, 200, 50, 0.5])
  })

  it("returns fallback for invalid input", () => {
    expect(parseCSSColor("not-a-color")).toEqual([0, 0, 0, 1])
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `cd packages/native && npx vitest run src/adapter/__tests__/cssColorParser.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement CSS color parser**

```typescript
// packages/native/src/adapter/cssColorParser.ts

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
  if (!color || typeof color !== "string") return FALLBACK

  const trimmed = color.trim().toLowerCase()

  // Named color
  if (NAMED_COLORS[trimmed]) return [...NAMED_COLORS[trimmed]] as RGBA

  // Hex
  if (trimmed.startsWith("#")) {
    return parseHex(trimmed)
  }

  // rgb/rgba functional
  if (trimmed.startsWith("rgb")) {
    return parseRGB(trimmed)
  }

  return FALLBACK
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
  return FALLBACK
}

function parseRGB(str: string): RGBA {
  // Match both rgb(r, g, b) and rgb(r g b / a) forms
  const nums = str.replace(/rgba?\s*\(/, "").replace(")", "")

  // Modern form: rgb(r g b / a)
  if (nums.includes("/")) {
    const [colorPart, alphaPart] = nums.split("/")
    const parts = colorPart.trim().split(/[\s,]+/).map(Number)
    const a = parseFloat(alphaPart.trim())
    return [parts[0], parts[1], parts[2], a]
  }

  // Legacy form: rgb(r, g, b) or rgba(r, g, b, a)
  const parts = nums.split(/[\s,]+/).map(s => parseFloat(s.trim()))
  return [
    parts[0] ?? 0,
    parts[1] ?? 0,
    parts[2] ?? 0,
    parts[3] ?? 1,
  ]
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `cd packages/native && npx vitest run src/adapter/__tests__/cssColorParser.test.ts`
Expected: All 7 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add packages/native/src/adapter/cssColorParser.ts packages/native/src/adapter/__tests__/cssColorParser.test.ts
git commit -m "feat(native): add CSS color string parser"
```

---

### Task 4: CSS Font Parser

**Files:**
- Create: `packages/native/src/adapter/cssFontParser.ts`
- Create: `packages/native/src/adapter/__tests__/cssFontParser.test.ts`

- [ ] **Step 1: Write failing tests**

```typescript
// packages/native/src/adapter/__tests__/cssFontParser.test.ts
import { describe, it, expect } from "vitest"
import { parseCSSFont } from "../cssFontParser"

describe("parseCSSFont", () => {
  it("parses simple font: '14px sans-serif'", () => {
    expect(parseCSSFont("14px sans-serif")).toEqual({
      size: 14,
      family: "sans-serif",
      weight: "normal",
      style: "normal",
    })
  })

  it("parses bold font: 'bold 16px Arial'", () => {
    expect(parseCSSFont("bold 16px Arial")).toEqual({
      size: 16,
      family: "Arial",
      weight: "bold",
      style: "normal",
    })
  })

  it("parses italic font: 'italic 12px Helvetica'", () => {
    expect(parseCSSFont("italic 12px Helvetica")).toEqual({
      size: 12,
      family: "Helvetica",
      weight: "normal",
      style: "italic",
    })
  })

  it("parses numeric weight: '600 14px system-ui'", () => {
    expect(parseCSSFont("600 14px system-ui")).toEqual({
      size: 14,
      family: "system-ui",
      weight: "600",
      style: "normal",
    })
  })

  it("parses bold italic: 'bold italic 18px Georgia'", () => {
    expect(parseCSSFont("bold italic 18px Georgia")).toEqual({
      size: 18,
      family: "Georgia",
      weight: "bold",
      style: "italic",
    })
  })

  it("handles em units by converting to px (1em = 16px)", () => {
    expect(parseCSSFont("1.5em monospace")).toEqual({
      size: 24,
      family: "monospace",
      weight: "normal",
      style: "normal",
    })
  })

  it("returns defaults for empty string", () => {
    expect(parseCSSFont("")).toEqual({
      size: 12,
      family: "sans-serif",
      weight: "normal",
      style: "normal",
    })
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `cd packages/native && npx vitest run src/adapter/__tests__/cssFontParser.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement CSS font parser**

```typescript
// packages/native/src/adapter/cssFontParser.ts

export interface ParsedFont {
  size: number
  family: string
  weight: string
  style: string
}

const DEFAULT_FONT: ParsedFont = {
  size: 12,
  family: "sans-serif",
  weight: "normal",
  style: "normal",
}

const WEIGHT_KEYWORDS = new Set([
  "normal", "bold", "bolder", "lighter",
  "100", "200", "300", "400", "500", "600", "700", "800", "900",
])

const STYLE_KEYWORDS = new Set(["normal", "italic", "oblique"])

/**
 * Parse a CSS font shorthand string into structured components.
 * Handles: "[style] [weight] size family"
 *
 * Examples:
 *   "14px sans-serif"
 *   "bold 16px Arial"
 *   "italic 600 18px Georgia"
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

  // Parse optional style
  if (i < tokens.length && STYLE_KEYWORDS.has(tokens[i]) && !tokens[i].includes("px") && !tokens[i].includes("em")) {
    style = tokens[i]
    i++
  }

  // Parse optional weight
  if (i < tokens.length && WEIGHT_KEYWORDS.has(tokens[i]) && !tokens[i].includes("px") && !tokens[i].includes("em")) {
    weight = tokens[i]
    i++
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
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `cd packages/native && npx vitest run src/adapter/__tests__/cssFontParser.test.ts`
Expected: All 7 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add packages/native/src/adapter/cssFontParser.ts packages/native/src/adapter/__tests__/cssFontParser.test.ts
git commit -m "feat(native): add CSS font shorthand parser"
```

---

### Task 5: Skia Gradient Adapter

**Files:**
- Create: `packages/native/src/adapter/SkiaGradientAdapter.ts`

- [ ] **Step 1: Write the adapter**

This implements the `CanvasGradient` interface — stores color stops and converts to a Skia shader when consumed by `SkiaCanvasContext`.

```typescript
// packages/native/src/adapter/SkiaGradientAdapter.ts
import type { Skia as SkiaType } from "@shopify/react-native-skia"
import { parseCSSColor } from "./cssColorParser"

interface ColorStop {
  offset: number
  color: string
}

/**
 * Adapter that mimics the CanvasGradient API.
 * Collects color stops via addColorStop(), then converts to a Skia shader
 * when toShader() is called by SkiaCanvasContext during fill/stroke.
 */
export class SkiaGradientAdapter {
  private stops: ColorStop[] = []

  constructor(
    private Skia: typeof SkiaType,
    private x0: number,
    private y0: number,
    private x1: number,
    private y1: number,
  ) {}

  addColorStop(offset: number, color: string): void {
    this.stops.push({ offset: Math.max(0, Math.min(1, offset)), color })
    this.stops.sort((a, b) => a.offset - b.offset)
  }

  /**
   * Convert collected stops into a Skia linear gradient shader.
   */
  toShader() {
    if (this.stops.length < 2) return null

    const colors = this.stops.map(s => {
      const [r, g, b, a] = parseCSSColor(s.color)
      return this.Skia.Color(r / 255, g / 255, b / 255, a)
    })
    const positions = this.stops.map(s => s.offset)

    return this.Skia.Shader.MakeLinearGradient(
      { x: this.x0, y: this.y0 },
      { x: this.x1, y: this.y1 },
      colors,
      positions,
      0 // TileMode.Clamp
    )
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add packages/native/src/adapter/SkiaGradientAdapter.ts
git commit -m "feat(native): add Skia gradient adapter"
```

---

### Task 6: SkiaCanvasContext — Core Adapter

**Files:**
- Create: `packages/native/src/adapter/SkiaCanvasContext.ts`
- Create: `packages/native/src/adapter/__tests__/SkiaCanvasContext.test.ts`

- [ ] **Step 1: Write failing tests for state management and path construction**

```typescript
// packages/native/src/adapter/__tests__/SkiaCanvasContext.test.ts
import { describe, it, expect, vi, beforeEach } from "vitest"

// We test the adapter against a mock Skia canvas to verify correct method dispatch.
// The mock captures calls for assertion.

function createMockSkia() {
  const pathOps: string[] = []
  const canvasOps: string[] = []

  const mockPath = {
    moveTo: vi.fn((x: number, y: number) => pathOps.push(`moveTo(${x},${y})`)),
    lineTo: vi.fn((x: number, y: number) => pathOps.push(`lineTo(${x},${y})`)),
    addArc: vi.fn(),
    close: vi.fn(() => pathOps.push("close")),
    reset: vi.fn(() => pathOps.length = 0),
    addRect: vi.fn(),
    op: vi.fn(),
    copy: vi.fn(),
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
    copy: vi.fn(() => ({ ...mockPaint, setColor: vi.fn(), setAlphaf: vi.fn(), setStyle: vi.fn(), setStrokeWidth: vi.fn(), setStrokeCap: vi.fn(), setStrokeJoin: vi.fn(), setShader: vi.fn(), setPathEffect: vi.fn(), setMaskFilter: vi.fn() })),
  }

  const mockCanvas = {
    save: vi.fn(() => canvasOps.push("save")),
    restore: vi.fn(() => canvasOps.push("restore")),
    drawPath: vi.fn((p: any, paint: any) => canvasOps.push("drawPath")),
    drawRect: vi.fn(() => canvasOps.push("drawRect")),
    drawText: vi.fn(() => canvasOps.push("drawText")),
    drawImage: vi.fn(() => canvasOps.push("drawImage")),
    clipPath: vi.fn(() => canvasOps.push("clipPath")),
    concat: vi.fn(() => canvasOps.push("concat")),
  }

  const Skia = {
    Path: { Make: vi.fn(() => mockPath) },
    Paint: { Make: vi.fn(() => mockPaint) },
    Color: vi.fn((r: number, g: number, b: number, a: number) => `rgba(${r},${g},${b},${a})`),
    Font: vi.fn(() => ({ setSize: vi.fn() })),
    Matrix: vi.fn(() => [1, 0, 0, 0, 1, 0, 0, 0, 1]),
    Shader: { MakeLinearGradient: vi.fn(() => "gradient-shader") },
    PathEffect: { MakeDash: vi.fn(() => "dash-effect") },
    MaskFilter: { MakeBlur: vi.fn(() => "blur-filter") },
    PaintStyle: { Fill: 0, Stroke: 1 },
    StrokeCap: { Butt: 0, Round: 1, Square: 2 },
    StrokeJoin: { Miter: 0, Round: 1, Bevel: 2 },
  }

  return { Skia, mockCanvas, mockPaint, mockPath, pathOps, canvasOps }
}

describe("SkiaCanvasContext", () => {
  let ctx: any
  let mocks: ReturnType<typeof createMockSkia>

  beforeEach(async () => {
    mocks = createMockSkia()
    const { SkiaCanvasContext } = await import("../SkiaCanvasContext")
    ctx = new SkiaCanvasContext(mocks.mockCanvas as any, mocks.Skia as any)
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

  it("fillRect delegates to canvas.drawRect", () => {
    ctx.fillStyle = "#00ff00"
    ctx.fillRect(10, 20, 100, 50)
    expect(mocks.mockCanvas.drawRect).toHaveBeenCalled()
  })

  it("createLinearGradient returns a gradient adapter with addColorStop", () => {
    const grad = ctx.createLinearGradient(0, 0, 100, 0)
    expect(grad).toBeDefined()
    expect(typeof grad.addColorStop).toBe("function")
    grad.addColorStop(0, "red")
    grad.addColorStop(1, "blue")
    // Assign as fillStyle and fill to trigger shader creation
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
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `cd packages/native && npx vitest run src/adapter/__tests__/SkiaCanvasContext.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement SkiaCanvasContext**

```typescript
// packages/native/src/adapter/SkiaCanvasContext.ts
import type { SkCanvas, Skia as SkiaAPI } from "@shopify/react-native-skia"
import { parseCSSColor } from "./cssColorParser"
import { parseCSSFont } from "./cssFontParser"
import { SkiaGradientAdapter } from "./SkiaGradientAdapter"

interface ContextState {
  fillStyle: string | SkiaGradientAdapter
  strokeStyle: string | SkiaGradientAdapter
  lineWidth: number
  lineCap: string
  lineJoin: string
  globalAlpha: number
  lineDash: number[]
  font: string
  textAlign: string
  textBaseline: string
  shadowColor: string
  shadowBlur: number
  shadowOffsetY: number
}

function defaultState(): ContextState {
  return {
    fillStyle: "#000000",
    strokeStyle: "#000000",
    lineWidth: 1,
    lineCap: "butt",
    lineJoin: "miter",
    globalAlpha: 1,
    lineDash: [],
    font: "10px sans-serif",
    textAlign: "start",
    textBaseline: "alphabetic",
    shadowColor: "rgba(0,0,0,0)",
    shadowBlur: 0,
    shadowOffsetY: 0,
  }
}

/**
 * Adapter that wraps a Skia SkCanvas and exposes the subset of
 * CanvasRenderingContext2D used by semiotic's canvas renderers.
 *
 * Usage:
 *   const ctx = new SkiaCanvasContext(skiaCanvas, Skia)
 *   lineCanvasRenderer(ctx as any, nodes, scales, layout)
 */
export class SkiaCanvasContext {
  private canvas: SkCanvas
  private Skia: typeof SkiaAPI
  private stateStack: ContextState[] = []
  private state: ContextState
  private currentPath: ReturnType<typeof SkiaAPI.Path.Make>

  constructor(canvas: SkCanvas, Skia: typeof SkiaAPI) {
    this.canvas = canvas
    this.Skia = Skia
    this.state = defaultState()
    this.currentPath = Skia.Path.Make()
  }

  // ── Style properties (getter/setter) ──────────────────────────────

  get fillStyle() { return this.state.fillStyle }
  set fillStyle(v: string | SkiaGradientAdapter | any) { this.state.fillStyle = v }

  get strokeStyle() { return this.state.strokeStyle }
  set strokeStyle(v: string | SkiaGradientAdapter | any) { this.state.strokeStyle = v }

  get lineWidth() { return this.state.lineWidth }
  set lineWidth(v: number) { this.state.lineWidth = v }

  get lineCap() { return this.state.lineCap }
  set lineCap(v: string) { this.state.lineCap = v }

  get lineJoin() { return this.state.lineJoin }
  set lineJoin(v: string) { this.state.lineJoin = v }

  get globalAlpha() { return this.state.globalAlpha }
  set globalAlpha(v: number) { this.state.globalAlpha = v }

  get font() { return this.state.font }
  set font(v: string) { this.state.font = v }

  get textAlign() { return this.state.textAlign }
  set textAlign(v: string) { this.state.textAlign = v }

  get textBaseline() { return this.state.textBaseline }
  set textBaseline(v: string) { this.state.textBaseline = v }

  get shadowColor() { return this.state.shadowColor }
  set shadowColor(v: string) { this.state.shadowColor = v }

  get shadowBlur() { return this.state.shadowBlur }
  set shadowBlur(v: number) { this.state.shadowBlur = v }

  get shadowOffsetY() { return this.state.shadowOffsetY }
  set shadowOffsetY(v: number) { this.state.shadowOffsetY = v }

  // ── State stack ───────────────────────────────────────────────────

  save(): void {
    this.stateStack.push({ ...this.state })
    this.canvas.save()
  }

  restore(): void {
    const prev = this.stateStack.pop()
    if (prev) this.state = prev
    this.canvas.restore()
  }

  // ── Transforms ────────────────────────────────────────────────────

  setTransform(a: number, b: number, c: number, d: number, e: number, f: number): void {
    // Reset to identity then apply the new transform
    // Skia matrix is [scaleX, skewX, transX, skewY, scaleY, transY, persp0, persp1, persp2]
    const matrix = [a, c, e, b, d, f, 0, 0, 1] as const
    this.canvas.concat(this.Skia.Matrix(matrix as any))
  }

  translate(x: number, y: number): void {
    const matrix = [1, 0, x, 0, 1, y, 0, 0, 1] as const
    this.canvas.concat(this.Skia.Matrix(matrix as any))
  }

  scale(x: number, y: number): void {
    const matrix = [x, 0, 0, 0, y, 0, 0, 0, 1] as const
    this.canvas.concat(this.Skia.Matrix(matrix as any))
  }

  rotate(angle: number): void {
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    const matrix = [cos, -sin, 0, sin, cos, 0, 0, 0, 1] as const
    this.canvas.concat(this.Skia.Matrix(matrix as any))
  }

  // ── Path construction ─────────────────────────────────────────────

  beginPath(): void {
    this.currentPath.reset()
  }

  moveTo(x: number, y: number): void {
    this.currentPath.moveTo(x, y)
  }

  lineTo(x: number, y: number): void {
    this.currentPath.lineTo(x, y)
  }

  arc(x: number, y: number, radius: number, startAngle: number, endAngle: number, ccw = false): void {
    // Convert radians to degrees for Skia
    const startDeg = (startAngle * 180) / Math.PI
    let sweepDeg = ((endAngle - startAngle) * 180) / Math.PI

    if (ccw && sweepDeg > 0) sweepDeg -= 360
    if (!ccw && sweepDeg < 0) sweepDeg += 360

    // Full circle special case
    if (Math.abs(sweepDeg) >= 360) {
      this.currentPath.addArc(
        { x: x - radius, y: y - radius, width: radius * 2, height: radius * 2 },
        startDeg,
        360
      )
      return
    }

    this.currentPath.addArc(
      { x: x - radius, y: y - radius, width: radius * 2, height: radius * 2 },
      startDeg,
      sweepDeg
    )
  }

  closePath(): void {
    this.currentPath.close()
  }

  rect(x: number, y: number, w: number, h: number): void {
    this.currentPath.addRect({ x, y, width: w, height: h })
  }

  clip(): void {
    this.canvas.clipPath(this.currentPath, 0, true) // ClipOp.Intersect, antiAlias
  }

  // ── Drawing ───────────────────────────────────────────────────────

  fill(pathOrRule?: any): void {
    const paint = this.makePaint("fill")
    const path = (pathOrRule && typeof pathOrRule === "object" && pathOrRule._skiaPath)
      ? pathOrRule._skiaPath
      : this.currentPath
    this.canvas.drawPath(path, paint)
  }

  stroke(pathOrRule?: any): void {
    const paint = this.makePaint("stroke")
    const path = (pathOrRule && typeof pathOrRule === "object" && pathOrRule._skiaPath)
      ? pathOrRule._skiaPath
      : this.currentPath
    this.canvas.drawPath(path, paint)
  }

  fillRect(x: number, y: number, w: number, h: number): void {
    const paint = this.makePaint("fill")
    this.canvas.drawRect({ x, y, width: w, height: h }, paint)
  }

  strokeRect(x: number, y: number, w: number, h: number): void {
    const paint = this.makePaint("stroke")
    this.canvas.drawRect({ x, y, width: w, height: h }, paint)
  }

  // ── Text ──────────────────────────────────────────────────────────

  fillText(text: string, x: number, y: number): void {
    const paint = this.makePaint("fill")
    const parsed = parseCSSFont(this.state.font)
    const font = this.Skia.Font(null, parsed.size)

    // Adjust x for textAlign
    let adjustedX = x
    if (this.state.textAlign === "center") {
      const width = font.getTextWidth?.(text) ?? text.length * parsed.size * 0.6
      adjustedX = x - width / 2
    } else if (this.state.textAlign === "right" || this.state.textAlign === "end") {
      const width = font.getTextWidth?.(text) ?? text.length * parsed.size * 0.6
      adjustedX = x - width
    }

    // Adjust y for textBaseline
    let adjustedY = y
    if (this.state.textBaseline === "middle") {
      adjustedY = y + parsed.size * 0.35
    } else if (this.state.textBaseline === "top" || this.state.textBaseline === "hanging") {
      adjustedY = y + parsed.size * 0.8
    }

    this.canvas.drawText(text, adjustedX, adjustedY, paint, font)
  }

  // ── Gradients ─────────────────────────────────────────────────────

  createLinearGradient(x0: number, y0: number, x1: number, y1: number): SkiaGradientAdapter {
    return new SkiaGradientAdapter(this.Skia, x0, y0, x1, y1)
  }

  createPattern(_image: any, _repetition: string): any {
    // Phase 1 stub — pattern support deferred to Phase 2
    return null
  }

  // ── Line dash ─────────────────────────────────────────────────────

  setLineDash(segments: number[]): void {
    this.state.lineDash = segments
  }

  // ── Image ─────────────────────────────────────────────────────────

  drawImage(_image: any, ..._args: any[]): void {
    // Phase 1 stub — image stamping deferred to Phase 2
  }

  // ── Internal: paint factory ───────────────────────────────────────

  private makePaint(mode: "fill" | "stroke") {
    const paint = this.Skia.Paint.Make()
    const PaintStyle = this.Skia.PaintStyle ?? { Fill: 0, Stroke: 1 }

    paint.setStyle(mode === "fill" ? PaintStyle.Fill : PaintStyle.Stroke)

    const styleValue = mode === "fill" ? this.state.fillStyle : this.state.strokeStyle

    if (styleValue instanceof SkiaGradientAdapter) {
      const shader = styleValue.toShader()
      if (shader) paint.setShader(shader)
      paint.setAlphaf(this.state.globalAlpha)
    } else if (typeof styleValue === "string") {
      const [r, g, b, a] = parseCSSColor(styleValue)
      paint.setColor(this.Skia.Color(r / 255, g / 255, b / 255, a * this.state.globalAlpha))
    }

    if (mode === "stroke") {
      paint.setStrokeWidth(this.state.lineWidth)

      const StrokeCap = this.Skia.StrokeCap ?? { Butt: 0, Round: 1, Square: 2 }
      const capMap: Record<string, number> = { butt: StrokeCap.Butt, round: StrokeCap.Round, square: StrokeCap.Square }
      paint.setStrokeCap(capMap[this.state.lineCap] ?? StrokeCap.Butt)

      const StrokeJoin = this.Skia.StrokeJoin ?? { Miter: 0, Round: 1, Bevel: 2 }
      const joinMap: Record<string, number> = { miter: StrokeJoin.Miter, round: StrokeJoin.Round, bevel: StrokeJoin.Bevel }
      paint.setStrokeJoin(joinMap[this.state.lineJoin] ?? StrokeJoin.Miter)

      // Dash pattern
      if (this.state.lineDash.length > 0) {
        const effect = this.Skia.PathEffect.MakeDash(this.state.lineDash, 0)
        paint.setPathEffect(effect)
      }
    }

    // Shadow
    if (this.state.shadowBlur > 0) {
      const filter = this.Skia.MaskFilter.MakeBlur(0, this.state.shadowBlur / 2, false)
      paint.setMaskFilter(filter)
    }

    return paint
  }
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `cd packages/native && npx vitest run src/adapter/__tests__/SkiaCanvasContext.test.ts`
Expected: All 7 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add packages/native/src/adapter/SkiaCanvasContext.ts packages/native/src/adapter/__tests__/SkiaCanvasContext.test.ts
git commit -m "feat(native): implement SkiaCanvasContext adapter for Canvas 2D → Skia"
```

---

### Task 7: Overlay — Axis and Grid Drawing

**Files:**
- Create: `packages/native/src/overlay/drawGrid.ts`
- Create: `packages/native/src/overlay/drawAxis.ts`
- Create: `packages/native/src/overlay/__tests__/drawAxis.test.ts`

- [ ] **Step 1: Write failing axis tests**

```typescript
// packages/native/src/overlay/__tests__/drawAxis.test.ts
import { describe, it, expect, vi } from "vitest"
import { computeAxisTicks } from "../drawAxis"
import { scaleLinear } from "d3-scale"

describe("computeAxisTicks", () => {
  it("generates ticks from a linear scale", () => {
    const scale = scaleLinear().domain([0, 100]).range([0, 500])
    const ticks = computeAxisTicks(scale, { orient: "bottom", tickCount: 5 })
    expect(ticks.length).toBeGreaterThanOrEqual(3)
    expect(ticks[0]).toHaveProperty("position")
    expect(ticks[0]).toHaveProperty("label")
  })

  it("deduplicates adjacent identical labels", () => {
    const scale = scaleLinear().domain([0, 10]).range([0, 100])
    const format = () => "same"
    const ticks = computeAxisTicks(scale, { orient: "bottom", tickCount: 5, tickFormat: format })
    // After dedup, only one tick should remain
    expect(ticks.length).toBe(1)
  })

  it("includes max tick when includeMax is true", () => {
    const scale = scaleLinear().domain([0, 97]).range([0, 500])
    const ticks = computeAxisTicks(scale, { orient: "bottom", tickCount: 5, includeMax: true })
    const labels = ticks.map(t => t.value)
    expect(labels).toContain(97)
  })
})
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `cd packages/native && npx vitest run src/overlay/__tests__/drawAxis.test.ts`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement drawGrid**

```typescript
// packages/native/src/overlay/drawGrid.ts
import type { SkiaCanvasContext } from "../adapter/SkiaCanvasContext"

export interface GridConfig {
  orientation: "horizontal" | "vertical"
  positions: number[]
  length: number
  style?: "solid" | "dashed" | "dotted"
  color?: string
  opacity?: number
}

/**
 * Draw grid lines on the Skia canvas context.
 */
export function drawGrid(ctx: SkiaCanvasContext, config: GridConfig): void {
  const { orientation, positions, length, color = "#e0e0e0", opacity = 0.5 } = config

  ctx.save()
  ctx.globalAlpha = opacity
  ctx.strokeStyle = color
  ctx.lineWidth = 1

  if (config.style === "dashed") {
    ctx.setLineDash([4, 4])
  } else if (config.style === "dotted") {
    ctx.setLineDash([1, 3])
  } else {
    ctx.setLineDash([])
  }

  for (const pos of positions) {
    ctx.beginPath()
    if (orientation === "horizontal") {
      ctx.moveTo(0, pos)
      ctx.lineTo(length, pos)
    } else {
      ctx.moveTo(pos, 0)
      ctx.lineTo(pos, length)
    }
    ctx.stroke()
  }

  ctx.restore()
}
```

- [ ] **Step 4: Implement drawAxis with computeAxisTicks**

```typescript
// packages/native/src/overlay/drawAxis.ts
import type { SkiaCanvasContext } from "../adapter/SkiaCanvasContext"

export interface AxisConfig {
  orient: "top" | "bottom" | "left" | "right"
  tickCount?: number
  tickFormat?: (value: any) => string
  includeMax?: boolean
  showGrid?: boolean
  gridStyle?: "solid" | "dashed" | "dotted"
  gridLength?: number
  color?: string
  tickSize?: number
  labelPadding?: number
  fontSize?: number
}

export interface AxisTick {
  position: number
  label: string
  value: any
}

/**
 * Compute tick marks from a d3 scale.
 * Deduplicates adjacent identical labels.
 * Optionally forces domain max as a tick.
 */
export function computeAxisTicks(
  scale: any,
  config: AxisConfig
): AxisTick[] {
  const { tickCount = 5, tickFormat, includeMax = false } = config

  const domain = scale.domain()
  let tickValues: any[] = scale.ticks ? scale.ticks(tickCount) : domain
  const format = tickFormat ?? (scale.tickFormat ? scale.tickFormat(tickCount) : String)

  // Include domain max if requested and not already present
  if (includeMax && domain.length >= 2) {
    const maxVal = domain[domain.length - 1]
    if (!tickValues.some((v: any) => v === maxVal)) {
      tickValues = [...tickValues, maxVal]
    }
  }

  // Build ticks with position and label
  const raw: AxisTick[] = tickValues.map((v: any) => ({
    position: scale(v) as number,
    label: format(v),
    value: v,
  }))

  // Deduplicate adjacent identical labels
  const deduped: AxisTick[] = []
  for (const tick of raw) {
    if (deduped.length === 0 || deduped[deduped.length - 1].label !== tick.label) {
      deduped.push(tick)
    }
  }

  return deduped
}

/**
 * Draw an axis (ticks + labels) on the Skia canvas context.
 */
export function drawAxis(
  ctx: SkiaCanvasContext,
  scale: any,
  config: AxisConfig,
  chartWidth: number,
  chartHeight: number
): void {
  const {
    orient,
    color = "#333333",
    tickSize = 6,
    labelPadding = 8,
    fontSize = 11,
  } = config

  const ticks = computeAxisTicks(scale, config)

  ctx.save()
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = 1
  ctx.font = `${fontSize}px sans-serif`

  for (const tick of ticks) {
    ctx.beginPath()

    switch (orient) {
      case "bottom":
        ctx.moveTo(tick.position, chartHeight)
        ctx.lineTo(tick.position, chartHeight + tickSize)
        ctx.stroke()
        ctx.textAlign = "center"
        ctx.textBaseline = "top"
        ctx.fillText(tick.label, tick.position, chartHeight + tickSize + labelPadding)
        break

      case "top":
        ctx.moveTo(tick.position, 0)
        ctx.lineTo(tick.position, -tickSize)
        ctx.stroke()
        ctx.textAlign = "center"
        ctx.textBaseline = "bottom"
        ctx.fillText(tick.label, tick.position, -tickSize - labelPadding)
        break

      case "left":
        ctx.moveTo(0, tick.position)
        ctx.lineTo(-tickSize, tick.position)
        ctx.stroke()
        ctx.textAlign = "right"
        ctx.textBaseline = "middle"
        ctx.fillText(tick.label, -tickSize - labelPadding, tick.position)
        break

      case "right":
        ctx.moveTo(chartWidth, tick.position)
        ctx.lineTo(chartWidth + tickSize, tick.position)
        ctx.stroke()
        ctx.textAlign = "left"
        ctx.textBaseline = "middle"
        ctx.fillText(tick.label, chartWidth + tickSize + labelPadding, tick.position)
        break
    }
  }

  // Draw axis baseline
  ctx.beginPath()
  switch (orient) {
    case "bottom":
      ctx.moveTo(0, chartHeight)
      ctx.lineTo(chartWidth, chartHeight)
      break
    case "top":
      ctx.moveTo(0, 0)
      ctx.lineTo(chartWidth, 0)
      break
    case "left":
      ctx.moveTo(0, 0)
      ctx.lineTo(0, chartHeight)
      break
    case "right":
      ctx.moveTo(chartWidth, 0)
      ctx.lineTo(chartWidth, chartHeight)
      break
  }
  ctx.stroke()

  ctx.restore()
}
```

- [ ] **Step 5: Run tests to verify they pass**

Run: `cd packages/native && npx vitest run src/overlay/__tests__/drawAxis.test.ts`
Expected: All 3 tests PASS.

- [ ] **Step 6: Commit**

```bash
git add packages/native/src/overlay/
git commit -m "feat(native): implement Skia axis and grid overlay drawing"
```

---

### Task 8: NativeFrame and NativeXYFrame

**Files:**
- Create: `packages/native/src/frames/NativeFrame.tsx`
- Create: `packages/native/src/frames/NativeXYFrame.tsx`
- Create: `packages/native/src/frames/useGestureHandlers.ts`

- [ ] **Step 1: Implement NativeFrame (Skia Canvas + gesture shell)**

```tsx
// packages/native/src/frames/NativeFrame.tsx
import React, { useMemo } from "react"
import { View, StyleSheet } from "react-native"
import { Canvas, useDrawCallback } from "@shopify/react-native-skia"
import type { SkCanvas, Skia as SkiaAPI } from "@shopify/react-native-skia"
import { GestureDetector, Gesture } from "react-native-gesture-handler"
import { SkiaCanvasContext } from "../adapter/SkiaCanvasContext"

export interface NativeFrameProps {
  width: number
  height: number
  margin: { top: number; right: number; bottom: number; left: number }
  Skia: typeof SkiaAPI
  onDraw: (ctx: SkiaCanvasContext, chartWidth: number, chartHeight: number) => void
  onTap?: (x: number, y: number) => void
  onPanUpdate?: (x: number, y: number) => void
  onPanEnd?: () => void
  onPinch?: (scale: number, focalX: number, focalY: number) => void
  enablePinch?: boolean
  style?: any
  accessibilityLabel?: string
  children?: React.ReactNode
}

export function NativeFrame({
  width,
  height,
  margin,
  Skia,
  onDraw,
  onTap,
  onPanUpdate,
  onPanEnd,
  onPinch,
  enablePinch = false,
  style,
  accessibilityLabel,
  children,
}: NativeFrameProps) {
  const chartWidth = width - margin.left - margin.right
  const chartHeight = height - margin.top - margin.bottom

  const drawCallback = useDrawCallback((canvas: SkCanvas) => {
    const ctx = new SkiaCanvasContext(canvas, Skia)
    ctx.translate(margin.left, margin.top)
    onDraw(ctx, chartWidth, chartHeight)
  }, [margin, chartWidth, chartHeight, onDraw])

  const tap = useMemo(() => {
    if (!onTap) return null
    return Gesture.Tap().onEnd(({ x, y }) => {
      onTap(x - margin.left, y - margin.top)
    })
  }, [onTap, margin])

  const pan = useMemo(() => {
    if (!onPanUpdate) return null
    return Gesture.Pan()
      .onUpdate(({ x, y }) => onPanUpdate(x - margin.left, y - margin.top))
      .onEnd(() => onPanEnd?.())
  }, [onPanUpdate, onPanEnd, margin])

  const pinch = useMemo(() => {
    if (!enablePinch || !onPinch) return null
    return Gesture.Pinch().onUpdate(({ scale, focalX, focalY }) => {
      onPinch(scale, focalX, focalY)
    })
  }, [enablePinch, onPinch])

  const composed = useMemo(() => {
    const gestures = [tap, pan, pinch].filter(Boolean)
    if (gestures.length === 0) return null
    if (gestures.length === 1) return gestures[0]!
    return Gesture.Simultaneous(...gestures as any)
  }, [tap, pan, pinch])

  const canvasElement = (
    <Canvas style={[{ width, height }, style]} onDraw={drawCallback}>
      {/* Skia declarative children could go here in future */}
    </Canvas>
  )

  return (
    <View
      style={styles.container}
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
    >
      {composed ? (
        <GestureDetector gesture={composed}>
          {canvasElement}
        </GestureDetector>
      ) : canvasElement}
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { position: "relative" },
})
```

- [ ] **Step 2: Implement useGestureHandlers**

```typescript
// packages/native/src/frames/useGestureHandlers.ts
import { useCallback } from "react"
import type { SceneNode, StreamScales } from "semiotic/core"

/**
 * Connects gesture events to semiotic's math-based hit testing.
 * findNearestNode is imported from semiotic/core at the call site.
 */
export interface GestureCallbacks {
  onTap: (x: number, y: number) => void
  onPanUpdate: (x: number, y: number) => void
  onPanEnd: () => void
}

export function useGestureHandlers(
  scene: SceneNode[],
  hoverRadius: number,
  findNearestNode: (scene: SceneNode[], px: number, py: number, maxDist: number) => any,
  onObservation?: (event: any) => void,
  onClick?: (datum: any, coords: { x: number; y: number }) => void,
): GestureCallbacks {
  const onTap = useCallback((x: number, y: number) => {
    const hit = findNearestNode(scene, x, y, hoverRadius)
    if (hit) {
      onClick?.(hit.node.datum, { x, y })
      onObservation?.({ type: "click", datum: hit.node.datum, x, y })
    }
  }, [scene, hoverRadius, findNearestNode, onClick, onObservation])

  const onPanUpdate = useCallback((x: number, y: number) => {
    const hit = findNearestNode(scene, x, y, hoverRadius)
    if (hit) {
      onObservation?.({ type: "hover", datum: hit.node.datum, x, y })
    }
  }, [scene, hoverRadius, findNearestNode, onObservation])

  const onPanEnd = useCallback(() => {
    onObservation?.({ type: "hover-end" })
  }, [onObservation])

  return { onTap, onPanUpdate, onPanEnd }
}
```

- [ ] **Step 3: Implement NativeXYFrame**

```tsx
// packages/native/src/frames/NativeXYFrame.tsx
import React, { useRef, useState, useCallback, forwardRef, useImperativeHandle } from "react"
import type { StreamRendererFn, SceneNode, StreamScales, StreamLayout, StreamChartType } from "semiotic/core"
import { PipelineStore, findNearestNode } from "semiotic/core"
import { lineCanvasRenderer, areaCanvasRenderer, pointCanvasRenderer, barCanvasRenderer } from "semiotic/core"
import { NativeFrame } from "./NativeFrame"
import type { NativeFrameProps } from "./NativeFrame"
import { useGestureHandlers } from "./useGestureHandlers"
import { drawAxis, drawGrid, computeAxisTicks } from "../overlay/drawAxis"
import type { SkiaCanvasContext } from "../adapter/SkiaCanvasContext"

const RENDERERS: Record<string, StreamRendererFn[]> = {
  line: [areaCanvasRenderer, lineCanvasRenderer, pointCanvasRenderer],
  area: [areaCanvasRenderer, pointCanvasRenderer],
  scatter: [pointCanvasRenderer],
  bar: [barCanvasRenderer],
}

export interface NativeXYFrameProps {
  chartType: string
  width?: number
  height?: number
  margin?: { top: number; right: number; bottom: number; left: number }
  Skia: any
  data?: any[]
  xAccessor?: string | ((d: any) => number)
  yAccessor?: string | ((d: any) => number)
  lineBy?: string | ((d: any) => string)
  colorBy?: string | ((d: any) => string)
  showGrid?: boolean
  showAxes?: boolean
  hoverRadius?: number
  title?: string
  onObservation?: (event: any) => void
  onClick?: (datum: any, coords: { x: number; y: number }) => void
}

export interface NativeXYFrameHandle {
  push(datum: any): void
  pushMany(data: any[]): void
  clear(): void
  getData(): any[]
}

export const NativeXYFrame = forwardRef<NativeXYFrameHandle, NativeXYFrameProps>((props, ref) => {
  const {
    chartType,
    width = 600,
    height = 400,
    margin = { top: 20, right: 20, bottom: 40, left: 50 },
    Skia,
    data,
    showGrid = false,
    showAxes = true,
    hoverRadius = 30,
    title,
    onObservation,
    onClick,
  } = props

  const storeRef = useRef<PipelineStore | null>(null)
  const [scene, setScene] = useState<SceneNode[]>([])
  const [scales, setScales] = useState<StreamScales | null>(null)

  const chartWidth = width - margin.left - margin.right
  const chartHeight = height - margin.top - margin.bottom
  const layout: StreamLayout = { width: chartWidth, height: chartHeight }

  // Initialize or update pipeline store when data changes
  if (data && data.length > 0) {
    if (!storeRef.current) {
      storeRef.current = new PipelineStore({
        chartType: chartType as StreamChartType,
        xAccessor: props.xAccessor,
        yAccessor: props.yAccessor,
        lineBy: props.lineBy,
        colorBy: props.colorBy,
      })
    }
    storeRef.current.ingest({ inserts: data, bounded: true })
    storeRef.current.computeScene(layout)
    if (storeRef.current.scene !== scene) {
      // Update on next tick to avoid setState during render
      // In practice, pipeline computation is synchronous
    }
  }

  // Push API
  useImperativeHandle(ref, () => ({
    push(datum: any) {
      storeRef.current?.ingest({ inserts: [datum] })
      storeRef.current?.computeScene(layout)
      setScene([...storeRef.current!.scene])
      setScales(storeRef.current!.scales)
    },
    pushMany(items: any[]) {
      storeRef.current?.ingest({ inserts: items })
      storeRef.current?.computeScene(layout)
      setScene([...storeRef.current!.scene])
      setScales(storeRef.current!.scales)
    },
    clear() {
      storeRef.current?.reset()
      setScene([])
      setScales(null)
    },
    getData() {
      return storeRef.current?.getData() ?? []
    },
  }), [layout])

  const gestureHandlers = useGestureHandlers(
    storeRef.current?.scene ?? [],
    hoverRadius,
    findNearestNode,
    onObservation,
    onClick,
  )

  const handleDraw = useCallback((ctx: SkiaCanvasContext, cw: number, ch: number) => {
    const store = storeRef.current
    if (!store || !store.scales) return

    const currentScene = store.scene
    const currentScales = store.scales
    const currentLayout = { width: cw, height: ch }

    // Draw grid
    if (showGrid && currentScales.x && currentScales.y) {
      const xTicks = computeAxisTicks(currentScales.x, { orient: "bottom" })
      const yTicks = computeAxisTicks(currentScales.y, { orient: "left" })
      drawGrid(ctx as any, {
        orientation: "vertical",
        positions: xTicks.map(t => t.position),
        length: ch,
      })
      drawGrid(ctx as any, {
        orientation: "horizontal",
        positions: yTicks.map(t => t.position),
        length: cw,
      })
    }

    // Dispatch to renderers
    const renderers = RENDERERS[chartType] ?? RENDERERS.line
    for (const renderer of renderers) {
      renderer(ctx as any, currentScene, currentScales, currentLayout)
    }

    // Draw axes
    if (showAxes && currentScales.x && currentScales.y) {
      drawAxis(ctx as any, currentScales.x, { orient: "bottom" }, cw, ch)
      drawAxis(ctx as any, currentScales.y, { orient: "left" }, cw, ch)
    }
  }, [chartType, showGrid, showAxes])

  return (
    <NativeFrame
      width={width}
      height={height}
      margin={margin}
      Skia={Skia}
      onDraw={handleDraw}
      onTap={gestureHandlers.onTap}
      onPanUpdate={gestureHandlers.onPanUpdate}
      onPanEnd={gestureHandlers.onPanEnd}
      accessibilityLabel={title}
    />
  )
})
```

- [ ] **Step 4: Commit**

```bash
git add packages/native/src/frames/
git commit -m "feat(native): implement NativeFrame and NativeXYFrame with Skia + gesture handling"
```

---

### Task 9: LineChart HOC

**Files:**
- Create: `packages/native/src/charts/xy/LineChart.tsx`
- Create: `packages/native/src/charts/__tests__/LineChart.test.tsx`

- [ ] **Step 1: Write a basic render test**

```typescript
// packages/native/src/charts/__tests__/LineChart.test.tsx
import { describe, it, expect, vi } from "vitest"

// Since we can't run React Native in vitest, test the config transform logic
describe("LineChart config transform", () => {
  it("maps LineChart props to NativeXYFrame props", async () => {
    const { buildLineChartFrameProps } = await import("../xy/LineChart")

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

  it("applies default values", async () => {
    const { buildLineChartFrameProps } = await import("../xy/LineChart")

    const result = buildLineChartFrameProps({
      data: [{ x: 1, y: 10 }],
    })

    expect(result.chartType).toBe("line")
    expect(result.xAccessor).toBe("x")
    expect(result.yAccessor).toBe("y")
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd packages/native && npx vitest run src/charts/__tests__/LineChart.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 3: Implement LineChart HOC**

```tsx
// packages/native/src/charts/xy/LineChart.tsx
import React, { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface LineChartProps {
  data?: any[]
  xAccessor?: string | ((d: any) => number)
  yAccessor?: string | ((d: any) => number)
  lineBy?: string | ((d: any) => string)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  width?: number
  height?: number
  margin?: { top: number; right: number; bottom: number; left: number }
  showGrid?: boolean
  showPoints?: boolean
  title?: string
  description?: string
  tooltip?: boolean | ((d: any) => React.ReactNode)
  hoverRadius?: number
  onObservation?: (event: any) => void
  onClick?: (datum: any, coords: { x: number; y: number }) => void
  Skia: any
}

/**
 * Transform LineChart user props into NativeXYFrame props.
 * Exported for testing without React Native dependencies.
 */
export function buildLineChartFrameProps(props: Omit<LineChartProps, "Skia">): Omit<NativeXYFrameProps, "Skia"> {
  return {
    chartType: "line",
    data: props.data,
    xAccessor: props.xAccessor ?? "x",
    yAccessor: props.yAccessor ?? "y",
    lineBy: props.lineBy,
    colorBy: props.colorBy,
    width: props.width ?? 600,
    height: props.height ?? 400,
    margin: props.margin ?? { top: 20, right: 20, bottom: 40, left: 50 },
    showGrid: props.showGrid ?? false,
    showAxes: true,
    hoverRadius: props.hoverRadius ?? 30,
    title: props.title,
    onObservation: props.onObservation,
    onClick: props.onClick,
  }
}

export const LineChart = forwardRef<NativeXYFrameHandle, LineChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildLineChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

LineChart.displayName = "LineChart"
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `cd packages/native && npx vitest run src/charts/__tests__/LineChart.test.tsx`
Expected: All 2 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add packages/native/src/charts/xy/LineChart.tsx packages/native/src/charts/__tests__/LineChart.test.tsx
git commit -m "feat(native): add LineChart HOC for React Native"
```

---

### Task 10: BarChart and Scatterplot HOCs

**Files:**
- Create: `packages/native/src/charts/ordinal/BarChart.tsx`
- Create: `packages/native/src/charts/xy/Scatterplot.tsx`
- Create: `packages/native/src/charts/__tests__/BarChart.test.tsx`
- Create: `packages/native/src/charts/__tests__/Scatterplot.test.tsx`

- [ ] **Step 1: Write failing BarChart test**

```typescript
// packages/native/src/charts/__tests__/BarChart.test.tsx
import { describe, it, expect } from "vitest"

describe("BarChart config transform", () => {
  it("maps BarChart props to NativeXYFrame props with bar chartType", async () => {
    const { buildBarChartFrameProps } = await import("../ordinal/BarChart")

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
  })

  it("applies default dimensions", async () => {
    const { buildBarChartFrameProps } = await import("../ordinal/BarChart")

    const result = buildBarChartFrameProps({
      data: [{ category: "A", value: 10 }],
    })

    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
    expect(result.chartType).toBe("bar")
  })
})
```

- [ ] **Step 2: Write failing Scatterplot test**

```typescript
// packages/native/src/charts/__tests__/Scatterplot.test.tsx
import { describe, it, expect } from "vitest"

describe("Scatterplot config transform", () => {
  it("maps Scatterplot props to NativeXYFrame scatter type", async () => {
    const { buildScatterplotFrameProps } = await import("../xy/Scatterplot")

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
})
```

- [ ] **Step 3: Run tests to verify they fail**

Run: `cd packages/native && npx vitest run src/charts/__tests__/BarChart.test.tsx src/charts/__tests__/Scatterplot.test.tsx`
Expected: FAIL — modules not found.

- [ ] **Step 4: Implement BarChart**

```tsx
// packages/native/src/charts/ordinal/BarChart.tsx
import React, { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface BarChartProps {
  data?: any[]
  categoryAccessor?: string | ((d: any) => string)
  valueAccessor?: string | ((d: any) => number)
  colorBy?: string | ((d: any) => string)
  colorScheme?: string | string[]
  orientation?: "vertical" | "horizontal"
  width?: number
  height?: number
  margin?: { top: number; right: number; bottom: number; left: number }
  showGrid?: boolean
  title?: string
  hoverRadius?: number
  onObservation?: (event: any) => void
  onClick?: (datum: any, coords: { x: number; y: number }) => void
  Skia: any
}

export function buildBarChartFrameProps(props: Omit<BarChartProps, "Skia">): Omit<NativeXYFrameProps, "Skia"> {
  const isHorizontal = props.orientation === "horizontal"
  return {
    chartType: "bar",
    data: props.data,
    xAccessor: isHorizontal ? (props.valueAccessor ?? "value") : (props.categoryAccessor ?? "category"),
    yAccessor: isHorizontal ? (props.categoryAccessor ?? "category") : (props.valueAccessor ?? "value"),
    colorBy: props.colorBy,
    width: props.width ?? 600,
    height: props.height ?? 400,
    margin: props.margin ?? { top: 20, right: 20, bottom: 40, left: 50 },
    showGrid: props.showGrid ?? false,
    showAxes: true,
    hoverRadius: props.hoverRadius ?? 30,
    title: props.title,
    onObservation: props.onObservation,
    onClick: props.onClick,
  }
}

export const BarChart = forwardRef<NativeXYFrameHandle, BarChartProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildBarChartFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

BarChart.displayName = "BarChart"
```

- [ ] **Step 5: Implement Scatterplot**

```tsx
// packages/native/src/charts/xy/Scatterplot.tsx
import React, { forwardRef } from "react"
import { NativeXYFrame } from "../../frames/NativeXYFrame"
import type { NativeXYFrameHandle, NativeXYFrameProps } from "../../frames/NativeXYFrame"

export interface ScatterplotProps {
  data?: any[]
  xAccessor?: string | ((d: any) => number)
  yAccessor?: string | ((d: any) => number)
  colorBy?: string | ((d: any) => string)
  sizeBy?: string | ((d: any) => number)
  pointRadius?: number
  width?: number
  height?: number
  margin?: { top: number; right: number; bottom: number; left: number }
  showGrid?: boolean
  title?: string
  hoverRadius?: number
  onObservation?: (event: any) => void
  onClick?: (datum: any, coords: { x: number; y: number }) => void
  Skia: any
}

export function buildScatterplotFrameProps(props: Omit<ScatterplotProps, "Skia">): Omit<NativeXYFrameProps, "Skia"> {
  return {
    chartType: "scatter",
    data: props.data,
    xAccessor: props.xAccessor ?? "x",
    yAccessor: props.yAccessor ?? "y",
    colorBy: props.colorBy,
    width: props.width ?? 600,
    height: props.height ?? 400,
    margin: props.margin ?? { top: 20, right: 20, bottom: 40, left: 50 },
    showGrid: props.showGrid ?? false,
    showAxes: true,
    hoverRadius: props.hoverRadius ?? 30,
    title: props.title,
    onObservation: props.onObservation,
    onClick: props.onClick,
  }
}

export const Scatterplot = forwardRef<NativeXYFrameHandle, ScatterplotProps>((props, ref) => {
  const { Skia, ...rest } = props
  const frameProps = buildScatterplotFrameProps(rest)
  return <NativeXYFrame ref={ref} {...frameProps} Skia={Skia} />
})

Scatterplot.displayName = "Scatterplot"
```

- [ ] **Step 6: Run tests to verify they pass**

Run: `cd packages/native && npx vitest run src/charts/__tests__/BarChart.test.tsx src/charts/__tests__/Scatterplot.test.tsx`
Expected: All tests PASS.

- [ ] **Step 7: Commit**

```bash
git add packages/native/src/charts/
git commit -m "feat(native): add BarChart and Scatterplot HOCs for React Native"
```

---

### Task 11: Package Entry Point and Exports

**Files:**
- Modify: `packages/native/src/index.ts`

- [ ] **Step 1: Wire up all exports**

```typescript
// packages/native/src/index.ts

// Adapter
export { SkiaCanvasContext } from "./adapter/SkiaCanvasContext"
export { parseCSSColor } from "./adapter/cssColorParser"
export { parseCSSFont } from "./adapter/cssFontParser"
export { SkiaGradientAdapter } from "./adapter/SkiaGradientAdapter"

// Frames
export { NativeFrame } from "./frames/NativeFrame"
export type { NativeFrameProps } from "./frames/NativeFrame"
export { NativeXYFrame } from "./frames/NativeXYFrame"
export type { NativeXYFrameProps, NativeXYFrameHandle } from "./frames/NativeXYFrame"

// Overlay
export { drawAxis, computeAxisTicks } from "./overlay/drawAxis"
export { drawGrid } from "./overlay/drawGrid"

// Charts — XY
export { LineChart } from "./charts/xy/LineChart"
export type { LineChartProps } from "./charts/xy/LineChart"
export { Scatterplot } from "./charts/xy/Scatterplot"
export type { ScatterplotProps } from "./charts/xy/Scatterplot"

// Charts — Ordinal
export { BarChart } from "./charts/ordinal/BarChart"
export type { BarChartProps } from "./charts/ordinal/BarChart"

// Re-export core utilities for convenience
export {
  PipelineStore,
  RingBuffer,
  IncrementalExtent,
  findNearestNode,
} from "semiotic/core"

export const VERSION = "0.1.0"
```

- [ ] **Step 2: Verify TypeScript compiles**

Run: `cd packages/native && npx tsc --noEmit`
Expected: No errors (may have warnings about peer deps — acceptable).

- [ ] **Step 3: Run all tests**

Run: `cd packages/native && npx vitest run`
Expected: All tests pass.

- [ ] **Step 4: Commit**

```bash
git add packages/native/src/index.ts
git commit -m "feat(native): wire up package entry point with all Phase 1 exports"
```

---

### Task 12: Integration Smoke Test

**Files:**
- Create: `packages/native/src/__tests__/integration.test.ts`

- [ ] **Step 1: Write integration test that verifies the full pipeline**

```typescript
// packages/native/src/__tests__/integration.test.ts
import { describe, it, expect } from "vitest"
import { parseCSSColor } from "../adapter/cssColorParser"
import { parseCSSFont } from "../adapter/cssFontParser"
import { SkiaGradientAdapter } from "../adapter/SkiaGradientAdapter"
import { computeAxisTicks } from "../overlay/drawAxis"
import { buildLineChartFrameProps } from "../charts/xy/LineChart"
import { buildBarChartFrameProps } from "../charts/ordinal/BarChart"
import { buildScatterplotFrameProps } from "../charts/xy/Scatterplot"
import { scaleLinear } from "d3-scale"

describe("Phase 1 integration", () => {
  it("CSS color parser handles all formats used by renderers", () => {
    // Formats found in semiotic renderers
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
    // Should not throw
    const shader = grad.toShader()
    expect(shader).toBe("shader")
  })

  it("axis ticks computed from d3 scale", () => {
    const scale = scaleLinear().domain([0, 100]).range([0, 500])
    const ticks = computeAxisTicks(scale, { orient: "bottom", tickCount: 5 })
    expect(ticks.length).toBeGreaterThan(0)
    expect(ticks.every(t => typeof t.position === "number")).toBe(true)
  })

  it("LineChart config transform produces valid frame props", () => {
    const props = buildLineChartFrameProps({
      data: Array.from({ length: 50 }, (_, i) => ({ x: i, y: Math.sin(i / 5) * 100 })),
      xAccessor: "x",
      yAccessor: "y",
    })
    expect(props.chartType).toBe("line")
    expect(props.data).toHaveLength(50)
  })

  it("BarChart config transform produces valid frame props", () => {
    const props = buildBarChartFrameProps({
      data: [
        { category: "Q1", value: 100 },
        { category: "Q2", value: 200 },
        { category: "Q3", value: 150 },
      ],
      categoryAccessor: "category",
      valueAccessor: "value",
    })
    expect(props.chartType).toBe("bar")
    expect(props.data).toHaveLength(3)
  })

  it("Scatterplot config transform produces valid frame props", () => {
    const props = buildScatterplotFrameProps({
      data: Array.from({ length: 100 }, () => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
      })),
    })
    expect(props.chartType).toBe("scatter")
    expect(props.data).toHaveLength(100)
  })
})
```

- [ ] **Step 2: Run integration tests**

Run: `cd packages/native && npx vitest run src/__tests__/integration.test.ts`
Expected: All 7 tests PASS.

- [ ] **Step 3: Run full test suite**

Run: `cd packages/native && npx vitest run`
Expected: All tests across all files pass.

- [ ] **Step 4: Commit**

```bash
git add packages/native/src/__tests__/integration.test.ts
git commit -m "test(native): add Phase 1 integration smoke tests"
```

---

## Phase 1 Completion Criteria

- [ ] `semiotic/core` entry point builds and exports all platform-agnostic modules
- [ ] `@semiotic/native` package exists with SkiaCanvasContext adapter
- [ ] CSS color and font parsers handle all formats used by semiotic renderers
- [ ] SkiaGradientAdapter converts CanvasGradient API to Skia shaders
- [ ] NativeFrame wraps Skia Canvas + react-native-gesture-handler
- [ ] NativeXYFrame dispatches to existing canvas renderers via SkiaCanvasContext
- [ ] Axis and grid overlay draws via SkiaCanvasContext
- [ ] LineChart, BarChart, Scatterplot HOCs export with props compatible to web API
- [ ] All unit and integration tests pass
- [ ] Existing `semiotic` web build is unaffected (verify with `npm run build && npm test`)

## What Comes Next (Phase 2+)

- NativeOrdinalFrame, NativeNetworkFrame, NativeGeoFrame
- Remaining 35 HOC charts
- Full SkiaOverlay (legend, annotations, tooltip)
- NativeThemeProvider
- Accessibility layer
- Export (PNG/SVG)
- Coordinated views wiring
- Visual regression test suite
- Package build (Rollup) and publishing setup
