# React Native Support via @shopify/react-native-skia

**Date**: 2026-04-05
**Status**: Approved
**Package**: `@semiotic/native`

## Summary

Add React Native rendering support to the Semiotic visualization library using `@shopify/react-native-skia`, without modifying existing web rendering behavior. The approach combines core module extraction from `semiotic` with a Canvas 2D → Skia adapter layer, enabling all 38 HOC charts plus realtime push API to work on React Native.

## Constraints

- Existing `semiotic` web behavior must not change
- Minimal modification to `semiotic` source — limited to extracting a `semiotic/core` entry point
- Full feature parity with web: all 38 HOCs, push API, coordinated views, export, accessibility
- All rendering (including axes, legends, annotations) done via Skia — no `react-native-svg` dependency
- Interactions via `react-native-gesture-handler`
- Distributed as independent `@semiotic/native` package

## Architecture Overview

```
semiotic/core (shared)          @semiotic/native (new)
┌─────────────────────┐        ┌──────────────────────────┐
│ SceneGraph types     │        │ SkiaCanvasContext adapter │
│ PipelineStore        │◄───────│ NativeFrame (Skia Canvas)│
│ Scene Builders       │        │ SkiaOverlay (axes/legend) │
│ RingBuffer           │        │ Native HOCs (38)          │
│ IncrementalExtent    │        │ Gesture handlers          │
│ Hit Testing (math)   │        │ NativeThemeProvider       │
│ StreamScales         │        │ Accessibility layer       │
│ Shared HOC hooks     │        │ Export (PNG/SVG)          │
│ Coordinated views    │        └──────────────────────────┘
│ Theme definitions    │
│ Canvas renderers     │
└─────────────────────┘
```

The abstraction boundary sits between PipelineStore (platform-agnostic) and rendering (platform-specific). The scene graph is pure data — pre-projected pixel coordinates with no rendering logic.

## 1. Core Extraction — `semiotic/core`

### Exports

| Module | Source | Purpose |
|--------|--------|---------|
| SceneGraph types | `SceneGraph.ts` | `SceneNode`, `LineSceneNode`, `AreaSceneNode`, `PointSceneNode`, `RectSceneNode`, `HeatcellSceneNode`, `CandlestickSceneNode` |
| PipelineStore | `PipelineStore.ts` | Data ingestion, scale computation, scene building |
| PipelineConfig | `PipelineStore.ts` | Pipeline configuration interface |
| RingBuffer | `realtime/RingBuffer.ts` | Sliding window data structure |
| IncrementalExtent | `realtime/IncrementalExtent.ts` | O(1) min/max tracking |
| Scene Builders | `xySceneBuilders/`, `ordinalSceneBuilders/` | Data → scene node transforms |
| Hit Testing | `CanvasHitTester.ts` | `findNearestNode`, `hitTestPoint`, `hitTestLine` — pure math |
| StreamScales | Type definitions | Scale object interfaces |
| Changeset | Type definitions | Data ingestion changeset interface |
| Canvas renderers | `renderers/*.ts` | All 30+ renderers, exported for Skia adapter consumption |
| HOC shared hooks | `charts/shared/` | `useChartMode`, `useChartSetup`, `useSortedData`, color scales, tooltip normalization |
| Coordinated views | `LinkedCharts.tsx`, `store/` | `LinkedCharts`, `CategoryColorProvider`, `useSelection`, `useLinkedHover`, `useBrushSelection` |
| Theme definitions | `store/ThemeStore.ts` | All 18 presets, `resolveThemePreset`, `LIGHT_THEME`, `DARK_THEME`, etc. |

### Not Exported (web-only)

- `canvasSetup.ts` — depends on `HTMLCanvasElement`
- `SVGOverlay.tsx` — React DOM SVG
- `StreamXYFrame.tsx` etc. — DOM refs, RAF loop
- `exportChart.ts` — depends on `document`, `Blob`, `Image`

### Changes to `semiotic`

1. New file: `src/core.ts` — re-exports listed modules
2. `package.json`: add `"./core"` to `exports` field
3. Rollup config: add `core` entry point
4. No modification to any existing implementation file

## 2. SkiaCanvasContext — Canvas 2D → Skia Adapter

A class wrapping Skia Canvas that implements the subset of `CanvasRenderingContext2D` actually used by the codebase (~25 methods).

### API Surface

```typescript
class SkiaCanvasContext {
  // State stack
  save(): void
  restore(): void

  // Transforms
  setTransform(a, b, c, d, e, f): void
  translate(x, y): void
  scale(x, y): void
  rotate(angle): void

  // Path construction
  beginPath(): void
  moveTo(x, y): void
  lineTo(x, y): void
  arc(x, y, r, startAngle, endAngle, ccw?): void
  closePath(): void
  rect(x, y, w, h): void
  clip(): void

  // Drawing
  fill(): void
  fill(path: Path2D): void
  stroke(): void
  stroke(path: Path2D): void
  fillRect(x, y, w, h): void
  strokeRect(x, y, w, h): void

  // Style properties
  fillStyle: string | CanvasGradient | CanvasPattern
  strokeStyle: string | CanvasGradient | CanvasPattern
  lineWidth: number
  lineCap: string
  lineJoin: string
  globalAlpha: number
  setLineDash(segments: number[]): void

  // Gradients & patterns
  createLinearGradient(x0, y0, x1, y1): SkiaGradientAdapter
  createPattern(image, repetition): SkiaPatternAdapter

  // Text
  fillText(text, x, y): void
  font: string
  textAlign: string
  textBaseline: string

  // Shadows
  shadowColor: string
  shadowBlur: number
  shadowOffsetY: number

  // Images
  drawImage(image, ...args): void
}
```

### Skia Mapping

| Canvas 2D | Skia Equivalent |
|-----------|----------------|
| `beginPath/moveTo/lineTo/arc/closePath` | Build `Skia.Path` object |
| `fill()` / `stroke()` | `canvas.drawPath(path, paint)` with `PaintStyle.Fill` / `PaintStyle.Stroke` |
| `fillRect` / `strokeRect` | `canvas.drawRect(rect, paint)` |
| `save()` / `restore()` | `canvas.save()` / `canvas.restore()` + internal style state stack |
| `globalAlpha` | `paint.setAlphaf(alpha)` |
| `fillStyle` (color string) | `paint.setColor(Skia.Color(str))` |
| `createLinearGradient` | `Skia.Shader.MakeLinearGradient(...)` → `paint.setShader()` |
| `createPattern` | `Skia.Shader.MakeImage` + `TileMode.Repeat` |
| `setLineDash` | `paint.setPathEffect(Skia.PathEffect.MakeDash(...))` |
| `clip()` | `canvas.clipPath(path)` |
| `fillText` | `canvas.drawText(text, x, y, paint, font)` |
| `font` (CSS string) | Parse to `Skia.Font(typeface, size)` |
| `shadowBlur/Color` | `paint.setMaskFilter(Skia.MaskFilter.MakeBlur(...))` |
| `drawImage` | `canvas.drawImage(skiaImage, x, y, paint)` |
| `Path2D` (SVG path string) | `Skia.Path.MakeFromSVGString(d)` |
| `setTransform/translate/scale/rotate` | `canvas.concat(Skia.Matrix(...))` |

### Internal State Stack

`save()/restore()` manages both Skia canvas transform stack and style state:

```typescript
interface ContextState {
  fillStyle: string | SkiaShader
  strokeStyle: string | SkiaShader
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
```

### Edge Cases

| Difference | Canvas 2D | Skia Adaptation |
|-----------|-----------|-----------------|
| `arc()` angles | Clockwise positive (y-down) | Skia `addArc` uses degrees — convert radians → degrees |
| Color parsing | CSS color strings (hex, rgb, rgba, named) | CSS color → Skia Color parser utility |
| `font` parsing | CSS font shorthand `"14px sans-serif"` | Parse to `{ size, family, weight, style }` |
| Gradient coordinates | In current transform space | Skia gradients also in transform space — consistent |

### Files

```
@semiotic/native/src/adapter/
  SkiaCanvasContext.ts
  SkiaGradientAdapter.ts
  SkiaPatternAdapter.ts
  SkiaPath2DAdapter.ts
  cssColorParser.ts
  cssFontParser.ts
```

## 3. NativeFrame — Skia Rendering + Gestures + Animation

### Component Architecture

```
NativeFrame (generic shell)
├── <Canvas> (@shopify/react-native-skia)
│   ├── Data layer — existing renderers via SkiaCanvasContext
│   ├── Overlay layer — SkiaOverlay (axes, grid, annotations, legend)
│   └── Interaction layer — crosshair, highlights, selection
├── <GestureDetector> (react-native-gesture-handler)
│   ├── Tap → click hit testing
│   ├── Pan → hover/drag/brush
│   ├── Pinch → zoom (geo charts)
│   └── LongPress → detail view
└── <AccessibilityLayer> (React Native View)
    ├── accessibilityRole="image"
    ├── accessibilityLabel={title + description}
    └── Accessible data table (hidden View tree)
```

### Render Loop

Web uses `requestAnimationFrame`. Native uses Skia's declarative model:

```typescript
// Native
<Canvas style={{ width, height }}>
  <Drawing onDraw={(canvas, size) => {
    const ctx = new SkiaCanvasContext(canvas, Skia)
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.translate(margin.left, margin.top)
    for (const renderer of renderers) {
      renderer(ctx, scene, scales, layout)
    }
  }} />
</Canvas>
```

Realtime charts use `Skia.useSharedValue` + `useFrameCallback` for 60fps updates.

### Gesture → Hit Testing

```typescript
const tap = Gesture.Tap().onEnd(({ x, y }) => {
  const dataX = x - margin.left
  const dataY = y - margin.top
  const hit = findNearestNode(scene, dataX, dataY, hoverRadius)
  if (hit) onObservation({ type: "click", datum: hit.node.datum, x, y })
})

const pan = Gesture.Pan()
  .onUpdate(({ x, y }) => {
    const hit = findNearestNode(scene, x - margin.left, y - margin.top, hoverRadius)
    setHoverPoint(hit)
  })
  .onEnd(() => setHoverPoint(null))

const pinch = Gesture.Pinch()  // geo charts only
  .onUpdate(({ scale, focalX, focalY }) => updateZoom(scale, focalX, focalY))
```

### Push API

Consistent with web via `forwardRef`:

```typescript
useImperativeHandle(ref, () => ({
  push(datum) { store.ingest({ inserts: [datum] }); scheduleRender() },
  pushMany(data) { store.ingest({ inserts: data }); scheduleRender() },
  clear() { store.reset(); scheduleRender() },
  getData() { return store.getData() },
}))
```

### Frame Variants

| Frame | Special Handling |
|-------|-----------------|
| NativeXYFrame | Standard path, all XY renderers |
| NativeOrdinalFrame | Radial projection support (Gauge/Pie/Donut) |
| NativeNetworkFrame | Force simulation via `useFrameCallback`, particle animation |
| NativeGeoFrame | Pinch zoom, pan, tile loading via RN Image |

### Files

```
@semiotic/native/src/frames/
  NativeFrame.tsx
  NativeXYFrame.tsx
  NativeOrdinalFrame.tsx
  NativeNetworkFrame.tsx
  NativeGeoFrame.tsx
  useNativeRenderLoop.ts
  useGestureHandlers.ts
```

## 4. SkiaOverlay — Axes, Legends, Annotations

All non-data decoration rendered in pure Skia on the same canvas, no DOM layering.

### Render Order

1. Grid lines (bottom)
2. Data marks (renderer layer)
3. Annotations (reference lines, bands, enclosures)
4. Axes (tick marks + labels)
5. Legend
6. Interaction overlay (crosshair, highlights, tooltip trigger area)

### Axis Renderer

Uses d3-scale `.ticks()` for tick positions. Features: adjacent duplicate label deduplication, auto-rotate when crowded, landmark tick bolding, grid line styles (solid/dashed/dotted).

### Legend Renderer

Draws color swatches + labels. Returns `LegendHitArea[]` for gesture-based highlight/isolate interaction.

### Annotation Types

| Type | Skia Drawing |
|------|-------------|
| `y-threshold` / `x-threshold` | Horizontal/vertical line + text label |
| `band` | Semi-transparent rect fill |
| `label` / `callout` | Connector line + text |
| `widget` | **Special** — RN View absolutely positioned over Canvas |
| `text` | `drawText` |
| `enclose` / `rect-enclose` | Circle/rect stroke |
| `highlight` | Semi-transparent rect overlay |
| `trend` | Regression line computation + draw |
| `category-highlight` | Semi-transparent column/row highlight |
| `bracket` | Bracket-shaped connector |

### Widget Annotations

`widget` contains ReactNode — cannot be drawn in Skia. Uses hybrid approach:

```jsx
<View style={{ position: "relative" }}>
  <Canvas style={{ width, height }}>
    {/* All Skia drawing */}
  </Canvas>
  {widgetAnnotations.map(ann => (
    <View key={ann.id} style={{
      position: "absolute",
      left: scales.x(ann.dataX) + margin.left + (ann.dx || 0),
      top: scales.y(ann.dataY) + margin.top + (ann.dy || 0),
    }}>
      {ann.content}
    </View>
  ))}
</View>
```

### Tooltip

RN View with absolute positioning, auto-flip near edges. Styled via theme context.

### Files

```
@semiotic/native/src/overlay/
  drawAxis.ts
  drawGrid.ts
  drawLegend.ts
  drawAnnotations.ts
  NativeTooltip.tsx
  WidgetOverlay.tsx
  layoutUtils.ts
```

## 5. Native HOC Charts

### Reuse Strategy

HOC core logic is configuration transformation (user props → Frame props). This logic is platform-agnostic and shared via `semiotic/core`:

```typescript
// Each Native HOC follows this pattern:
import { useChartMode, useChartSetup, resolveColorScale } from "semiotic/core"
import { NativeXYFrame } from "../../frames/NativeXYFrame"

export const LineChart = forwardRef((props, ref) => {
  const resolved = useChartMode(props)
  const setup = useChartSetup(resolved)
  const frameProps = { chartType: "line", ...setup }
  return <NativeXYFrame ref={ref} {...frameProps} />
})
```

### Chart Count by Frame

| Category | Charts | Frame |
|----------|--------|-------|
| XY (10) | LineChart, AreaChart, StackedAreaChart, Scatterplot, BubbleChart, ConnectedScatterplot, QuadrantChart, MultiAxisLineChart, Heatmap | NativeXYFrame |
| Ordinal (14) | BarChart, StackedBarChart, GroupedBarChart, SwarmPlot, BoxPlot, Histogram, ViolinPlot, RidgelinePlot, DotPlot, PieChart, DonutChart, FunnelChart, SwimlaneChart, LikertChart, GaugeChart | NativeOrdinalFrame |
| Network (7) | ForceDirectedGraph, SankeyDiagram, ChordDiagram, TreeDiagram, Treemap, CirclePack, OrbitDiagram | NativeNetworkFrame |
| Geo (4) | ChoroplethMap, ProportionalSymbolMap, FlowMap, DistanceCartogram | NativeGeoFrame |
| Realtime (5) | RealtimeLineChart, RealtimeHistogram, RealtimeSwarmChart, RealtimeWaterfallChart, RealtimeHeatmap | NativeXYFrame (push mode) |

### Props Compatibility

Props interfaces are identical to web, with these exceptions:

| Prop | Web | Native | Reason |
|------|-----|--------|--------|
| `tooltip` (ReactNode return) | DOM element | RN View | User returns RN components |
| `categoryFormat` (ReactNode return) | `<foreignObject>` | Skia text or RN View overlay | No SVG foreignObject |
| `annotations[].content` (widget) | DOM element | RN View | Absolute-positioned overlay |
| `className` | CSS class name | **Not supported** — use `style` | RN has no CSS |
| `frameProps` | Passes to StreamFrame | Passes to NativeFrame | Some Frame-specific props differ |

### Coordinated Views

`LinkedCharts`, `CategoryColorProvider`, selection hooks are pure React Context — directly re-exported from `semiotic/core`.

### Entry Points

```
@semiotic/native          → all exports
@semiotic/native/xy       → XY charts
@semiotic/native/ordinal  → Ordinal charts
@semiotic/native/network  → Network charts
@semiotic/native/geo      → Geo charts
@semiotic/native/realtime → Realtime charts
```

## 6. Theme, Accessibility, Export

### Theme System

`NativeThemeProvider` uses React Context instead of CSS custom properties:

```typescript
export function NativeThemeProvider({ theme, children }) {
  const resolved = typeof theme === "string"
    ? resolveThemePreset(theme)
    : mergeTheme(theme)
  return <ThemeContext.Provider value={resolved}>{children}</ThemeContext.Provider>
}
```

All 18 presets reused from `semiotic/core`. Dark mode auto-detection via RN `useColorScheme()`.

### Accessibility

| Feature | Web | Native |
|---------|-----|--------|
| Role | `role="group"` + `role="img"` | `accessibilityRole="image"` |
| Label | `<title>` + `<desc>` | `accessibilityLabel` + `accessibilityHint` |
| Data summary | sr-only HTML table | Hidden RN FlatList, `accessibilityRole="list"`, JIT |
| Keyboard nav | Arrow/Home/End/PageUp/PageDown | External keyboard via `onKeyDown` |
| Focus ring | CSS outline | Skia dashed ring |
| Reduced motion | `prefers-reduced-motion` | `AccessibilityInfo.isReduceMotionEnabled()` |
| High contrast | `forced-colors` | `AccessibilityInfo.isBoldTextEnabled()` (approximate) |
| Screen reader | `aria-live` tooltip | `AccessibilityInfo.announceForAccessibility()` |

### Export

| Format | Implementation |
|--------|---------------|
| PNG | `Skia.makeImageSnapshot()` → `encodeToBase64()` |
| SVG | Reuse `semiotic/core` `SceneToSVG` — scene nodes → SVG string |
| Config serialization | `toConfig`/`fromConfig`/`toURL`/`fromURL` — pure data, direct reuse |

## 7. Package Structure & Dependencies

### `@semiotic/native` Dependencies

```
peerDependencies:
  react: >=18.0.0
  react-native: >=0.71.0
  @shopify/react-native-skia: >=1.0.0
  react-native-gesture-handler: >=2.12.0
  semiotic: >=3.2.0

dependencies:
  d3-scale, d3-shape, d3-array, d3-time-format, d3-geo, d3-hierarchy, d3-force
```

### Build

- TypeScript `strict: true`, target ES2020
- Rollup: ESM + CJS dual format
- Externalize all peer dependencies
- Metro bundler compatible

### Test Strategy

| Level | Tool | Coverage |
|-------|------|---------|
| Unit | Vitest | SkiaCanvasContext adapter, CSS parsers, overlay layout, hit testing |
| Component | React Native Testing Library | HOC rendering, gesture callbacks, accessibility attributes |
| Visual regression | Skia `makeImageSnapshot` + pixel diff | Render output compared against web canvas screenshots |
| Integration | Detox / Maestro | Real-device interaction flows (tap, pan, pinch, tooltip) |

## Full Directory Structure

```
@semiotic/native/
├── src/
│   ├── adapter/
│   │   ├── SkiaCanvasContext.ts
│   │   ├── SkiaGradientAdapter.ts
│   │   ├── SkiaPatternAdapter.ts
│   │   ├── SkiaPath2DAdapter.ts
│   │   ├── cssColorParser.ts
│   │   └── cssFontParser.ts
│   ├── frames/
│   │   ├── NativeFrame.tsx
│   │   ├── NativeXYFrame.tsx
│   │   ├── NativeOrdinalFrame.tsx
│   │   ├── NativeNetworkFrame.tsx
│   │   ├── NativeGeoFrame.tsx
│   │   ├── useNativeRenderLoop.ts
│   │   └── useGestureHandlers.ts
│   ├── overlay/
│   │   ├── drawAxis.ts
│   │   ├── drawGrid.ts
│   │   ├── drawLegend.ts
│   │   ├── drawAnnotations.ts
│   │   ├── NativeTooltip.tsx
│   │   ├── WidgetOverlay.tsx
│   │   └── layoutUtils.ts
│   ├── charts/
│   │   ├── xy/           (10 HOCs)
│   │   ├── ordinal/      (14 HOCs)
│   │   ├── network/      (7 HOCs)
│   │   ├── geo/          (4 HOCs)
│   │   └── realtime/     (5 HOCs)
│   ├── theme/
│   │   ├── NativeThemeProvider.tsx
│   │   ├── useNativeTheme.ts
│   │   └── themeToStyle.ts
│   ├── accessibility/
│   │   ├── useNativeReducedMotion.ts
│   │   ├── useNativeHighContrast.ts
│   │   ├── AccessibleDataTable.tsx
│   │   └── announceUtils.ts
│   ├── export/
│   │   └── exportNativeChart.ts
│   ├── index.ts
│   ├── xy.ts
│   ├── ordinal.ts
│   ├── network.ts
│   ├── geo.ts
│   └── realtime.ts
├── package.json
├── tsconfig.json
├── rollup.config.js
└── README.md
```
