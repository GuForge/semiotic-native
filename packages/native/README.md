# @semiotic/native

React Native chart components powered by [Semiotic](https://github.com/nteract/semiotic) and [@shopify/react-native-skia](https://shopify.github.io/react-native-skia/).

41 HOC chart components with the same API as the web version, rendered via Skia on React Native.

## Installation

```bash
npm install @semiotic/native semiotic @shopify/react-native-skia react-native-gesture-handler
```

### Peer Dependencies

| Package | Version |
|---------|---------|
| react | >= 18.0.0 |
| react-native | >= 0.71.0 |
| @shopify/react-native-skia | >= 1.0.0 |
| react-native-gesture-handler | >= 2.12.0 |
| semiotic | >= 3.2.0 |

## Quick Start

```tsx
import { useSkia } from "@shopify/react-native-skia"
import { LineChart } from "@semiotic/native"

function MyChart() {
  const Skia = useSkia()
  return (
    <LineChart
      Skia={Skia}
      data={[
        { x: 1, y: 10 },
        { x: 2, y: 25 },
        { x: 3, y: 15 },
      ]}
      xAccessor="x"
      yAccessor="y"
      width={350}
      height={250}
      showGrid
    />
  )
}
```

## Available Charts (41)

### XY Charts (10)

LineChart, AreaChart, StackedAreaChart, Scatterplot, BubbleChart, ConnectedScatterplot, QuadrantChart, MultiAxisLineChart, Heatmap

### Ordinal Charts (15)

BarChart, StackedBarChart, GroupedBarChart, PieChart, DonutChart, SwarmPlot, BoxPlot, Histogram, ViolinPlot, RidgelinePlot, DotPlot, FunnelChart, SwimlaneChart, LikertChart, GaugeChart

### Network Charts (7)

ForceDirectedGraph, SankeyDiagram, ChordDiagram, TreeDiagram, Treemap, CirclePack, OrbitDiagram

### Geo Charts (4)

ChoroplethMap, ProportionalSymbolMap, FlowMap, DistanceCartogram

### Realtime Charts (5)

RealtimeLineChart, RealtimeHistogram, RealtimeSwarmChart, RealtimeWaterfallChart, RealtimeHeatmap

## Architecture

```
semiotic/core (shared)            @semiotic/native
+-----------------------+        +----------------------------+
| SceneGraph types      |        | SkiaCanvasContext adapter   |
| PipelineStore         |<-------| NativeFrame (Skia Canvas)  |
| Scene Builders        |        | SkiaOverlay (axes/legend)  |
| Canvas Renderers      |        | 41 Native HOCs             |
| Hit Testing (math)    |        | Gesture handlers           |
| Shared HOC hooks      |        | NativeThemeProvider        |
+-----------------------+        | Accessibility + Export     |
                                 +----------------------------+
```

The core insight: semiotic's existing 30+ canvas renderers accept a `CanvasRenderingContext2D` parameter. `SkiaCanvasContext` wraps a Skia canvas behind that same interface, so all renderers run unchanged on React Native.

## Features

### Theme

```tsx
import { NativeThemeProvider } from "@semiotic/native"

<NativeThemeProvider theme="dark">
  <LineChart Skia={Skia} data={data} />
</NativeThemeProvider>
```

Built-in presets: `"light"`, `"dark"`. Pass a custom `NativeTheme` object for full control.

### Push API (Realtime Streaming)

```tsx
import { useRef } from "react"
import { RealtimeLineChart } from "@semiotic/native"

const ref = useRef()

// Push data points
ref.current.push({ time: Date.now(), value: Math.random() * 100 })

<RealtimeLineChart
  ref={ref}
  Skia={Skia}
  timeAccessor="time"
  valueAccessor="value"
  windowSize={200}
/>
```

All HOCs support push API: `push()`, `pushMany()`, `clear()`, `getData()`.

### Gestures

- **Tap** for click/select
- **Pan** for hover/brush
- **Pinch** for zoom (geo charts)

Powered by `react-native-gesture-handler`. Hit testing uses semiotic's math-based scene graph lookup.

### Export

```tsx
import { exportChartAsPNG, exportChartAsSVG } from "@semiotic/native"

// PNG via Skia snapshot
const base64 = exportChartAsPNG(canvasRef)

// SVG via scene graph conversion
const svgString = exportChartAsSVG(scene, width, height, margin)
```

### Accessibility

- `useNativeReducedMotion()` — detects reduced motion preference
- `announceForAccessibility(message)` — screen reader announcements
- `AccessibleDataTable` — sr-only data table for chart content
- All frames render with `accessibilityRole="image"` and `accessibilityLabel`

## Props Compatibility

Chart props are identical to the web version with these exceptions:

| Prop | Web | Native |
|------|-----|--------|
| `Skia` | N/A | **Required** — pass Skia instance from `useSkia()` |
| `tooltip` (ReactNode) | DOM element | RN View |
| `className` | CSS class | Not supported — use `style` |

## License

Same as [semiotic](https://github.com/nteract/semiotic).
