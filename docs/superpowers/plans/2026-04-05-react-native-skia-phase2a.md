# React Native Skia Support — Phase 2A: Ordinal Frame + Remaining HOCs + Overlay

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add NativeOrdinalFrame, complete all 35 remaining HOC charts, and implement legend/tooltip overlay for full chart coverage on React Native.

**Architecture:** Export ordinal-specific modules from `semiotic/core`, create NativeOrdinalFrame using OrdinalPipelineStore + existing renderers via SkiaCanvasContext, batch-create HOCs using the established config-transform pattern, add legend and tooltip as Skia overlay + RN View components.

**Tech Stack:** TypeScript, React Native, @shopify/react-native-skia, react-native-gesture-handler, d3-scale, Vitest

**Depends on:** Phase 1 complete (semiotic/core, SkiaCanvasContext, NativeXYFrame, 3 HOCs)

---

## File Map

### Changes to `semiotic/core` (existing)

| Action | File | Purpose |
|--------|------|---------|
| Modify | `src/components/semiotic-core.ts` | Add ordinal types, OrdinalPipelineStore, ordinal scene builders |

### New files in `@semiotic/native`

| File | Purpose |
|------|---------|
| `src/frames/NativeOrdinalFrame.tsx` | Ordinal-specific frame (bar, pie, violin, etc.) |
| `src/overlay/drawLegend.ts` | Legend drawing via SkiaCanvasContext |
| `src/overlay/NativeTooltip.tsx` | RN View tooltip component |
| `src/overlay/__tests__/drawLegend.test.ts` | Legend tests |
| `src/charts/xy/AreaChart.tsx` | + config |
| `src/charts/xy/StackedAreaChart.tsx` | + config |
| `src/charts/xy/BubbleChart.tsx` | + config |
| `src/charts/xy/ConnectedScatterplot.tsx` | + config |
| `src/charts/xy/QuadrantChart.tsx` | + config |
| `src/charts/xy/MultiAxisLineChart.tsx` | + config |
| `src/charts/xy/Heatmap.tsx` | + config |
| `src/charts/ordinal/StackedBarChart.tsx` | + config |
| `src/charts/ordinal/GroupedBarChart.tsx` | + config |
| `src/charts/ordinal/PieChart.tsx` | + config |
| `src/charts/ordinal/DonutChart.tsx` | + config |
| `src/charts/ordinal/SwarmPlot.tsx` | + config |
| `src/charts/ordinal/BoxPlot.tsx` | + config |
| `src/charts/ordinal/Histogram.tsx` | + config |
| `src/charts/ordinal/ViolinPlot.tsx` | + config |
| `src/charts/ordinal/RidgelinePlot.tsx` | + config |
| `src/charts/ordinal/DotPlot.tsx` | + config |
| `src/charts/ordinal/FunnelChart.tsx` | + config |
| `src/charts/ordinal/SwimlaneChart.tsx` | + config |
| `src/charts/ordinal/LikertChart.tsx` | + config |
| `src/charts/ordinal/GaugeChart.tsx` | + config |
| `src/charts/realtime/RealtimeLineChart.tsx` | + config |
| `src/charts/realtime/RealtimeHistogram.tsx` | + config |
| `src/charts/realtime/RealtimeSwarmChart.tsx` | + config |
| `src/charts/realtime/RealtimeWaterfallChart.tsx` | + config |
| `src/charts/realtime/RealtimeHeatmap.tsx` | + config |
| `src/charts/__tests__/ordinalCharts.test.ts` | Batch tests for ordinal config transforms |
| `src/charts/__tests__/xyCharts.test.ts` | Batch tests for XY config transforms |
| `src/charts/__tests__/realtimeCharts.test.ts` | Batch tests for realtime config transforms |

---

### Task 1: Expand semiotic/core with ordinal exports

Export OrdinalPipelineStore, ordinal scene builders, ordinal types from semiotic/core.

### Task 2: NativeOrdinalFrame

Create the ordinal-specific frame supporting bar, pie, donut, violin, boxplot, funnel, etc. Dispatches to existing ordinal renderers via SkiaCanvasContext.

### Task 3: Remaining 7 XY HOCs

AreaChart, StackedAreaChart, BubbleChart, ConnectedScatterplot, QuadrantChart, MultiAxisLineChart, Heatmap — all follow the same config-transform pattern.

### Task 4: 13 remaining Ordinal HOCs

StackedBarChart, GroupedBarChart, PieChart, DonutChart, SwarmPlot, BoxPlot, Histogram, ViolinPlot, RidgelinePlot, DotPlot, FunnelChart, SwimlaneChart, LikertChart, GaugeChart.

### Task 5: 5 Realtime HOCs

RealtimeLineChart, RealtimeHistogram, RealtimeSwarmChart, RealtimeWaterfallChart, RealtimeHeatmap.

### Task 6: Legend overlay

drawLegend function rendering color swatches + labels via SkiaCanvasContext, returning hit areas for interaction.

### Task 7: Tooltip component

NativeTooltip as an absolute-positioned RN View with auto-flip positioning.

### Task 8: Update entry point and integration tests

Wire up all new exports, add integration tests for ordinal charts and overlay.
