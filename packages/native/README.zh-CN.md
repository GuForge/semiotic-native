# @semiotic/native

基于 [Semiotic](https://github.com/nteract/semiotic) 和 [@shopify/react-native-skia](https://shopify.github.io/react-native-skia/) 的 React Native 图表组件库。

提供 41 个 HOC 图表组件，API 与 Web 版本完全一致，通过 Skia 在 React Native 上渲染。

## 安装

```bash
npm install @semiotic/native semiotic @shopify/react-native-skia react-native-gesture-handler
```

### 依赖要求

| 依赖 | 版本 |
|------|------|
| react | >= 18.0.0 |
| react-native | >= 0.71.0 |
| @shopify/react-native-skia | >= 1.0.0 |
| react-native-gesture-handler | >= 2.12.0 |
| semiotic | >= 3.2.0 |

## 快速开始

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

## 图表列表（41 个）

### XY 图表（10 个）

LineChart（折线图）、AreaChart（面积图）、StackedAreaChart（堆叠面积图）、Scatterplot（散点图）、BubbleChart（气泡图）、ConnectedScatterplot（连接散点图）、QuadrantChart（象限图）、MultiAxisLineChart（双轴折线图）、Heatmap（热力图）

### 序数图表（15 个）

BarChart（柱状图）、StackedBarChart（堆叠柱状图）、GroupedBarChart（分组柱状图）、PieChart（饼图）、DonutChart（环形图）、SwarmPlot（蜂群图）、BoxPlot（箱线图）、Histogram（直方图）、ViolinPlot（小提琴图）、RidgelinePlot（山脊图）、DotPlot（点图）、FunnelChart（漏斗图）、SwimlaneChart（泳道图）、LikertChart（李克特图）、GaugeChart（仪表盘）

### 网络图表（7 个）

ForceDirectedGraph（力导向图）、SankeyDiagram（桑基图）、ChordDiagram（弦图）、TreeDiagram（树图）、Treemap（矩形树图）、CirclePack（圆形填充图）、OrbitDiagram（轨道图）

### 地理图表（4 个）

ChoroplethMap（等值线地图）、ProportionalSymbolMap（比例符号地图）、FlowMap（流量地图）、DistanceCartogram（距离变形图）

### 实时图表（5 个）

RealtimeLineChart（实时折线图）、RealtimeHistogram（实时直方图）、RealtimeSwarmChart（实时蜂群图）、RealtimeWaterfallChart（实时瀑布图）、RealtimeHeatmap（实时热力图）

## 架构

```
semiotic/core（共享层）           @semiotic/native
+-----------------------+        +----------------------------+
| SceneGraph 类型        |        | SkiaCanvasContext 适配器    |
| PipelineStore 管线     |<-------| NativeFrame (Skia Canvas)  |
| Scene Builders 构建器  |        | SkiaOverlay (轴/图例)       |
| Canvas Renderers 渲染器|        | 41 个 Native HOC 图表       |
| Hit Testing 命中测试   |        | 手势处理器                   |
| 共享 HOC hooks         |        | NativeThemeProvider 主题    |
+-----------------------+        | 无障碍 + 导出               |
                                 +----------------------------+
```

核心思路：semiotic 的 30+ 个 canvas 渲染器接受 `CanvasRenderingContext2D` 参数。`SkiaCanvasContext` 将 Skia canvas 包装为同样的接口，使所有渲染器无需修改即可在 React Native 上运行。

## 功能

### 主题

```tsx
import { NativeThemeProvider } from "@semiotic/native"

<NativeThemeProvider theme="dark">
  <LineChart Skia={Skia} data={data} />
</NativeThemeProvider>
```

内置预设：`"light"`（浅色）、`"dark"`（深色）。也可传入自定义 `NativeTheme` 对象。

### Push API（实时数据流）

```tsx
import { useRef } from "react"
import { RealtimeLineChart } from "@semiotic/native"

const ref = useRef()

// 推送数据点
ref.current.push({ time: Date.now(), value: Math.random() * 100 })

<RealtimeLineChart
  ref={ref}
  Skia={Skia}
  timeAccessor="time"
  valueAccessor="value"
  windowSize={200}
/>
```

所有 HOC 均支持 push API：`push()`、`pushMany()`、`clear()`、`getData()`。

### 手势

- **点击** — 选择数据点
- **拖动** — 悬浮/刷选
- **双指缩放** — 缩放（地理图表）

基于 `react-native-gesture-handler`，命中测试使用 semiotic 的数学场景图查找。

### 导出

```tsx
import { exportChartAsPNG, exportChartAsSVG } from "@semiotic/native"

// PNG — 通过 Skia 快照
const base64 = exportChartAsPNG(canvasRef)

// SVG — 通过场景图转换
const svgString = exportChartAsSVG(scene, width, height, margin)
```

### 无障碍

- `useNativeReducedMotion()` — 检测减弱动效偏好
- `announceForAccessibility(message)` — 屏幕阅读器播报
- `AccessibleDataTable` — 仅屏幕阅读器可见的数据表格
- 所有 Frame 组件渲染时带有 `accessibilityRole="image"` 和 `accessibilityLabel`

## Props 兼容性

图表 props 与 Web 版本一致，以下例外：

| Prop | Web | Native |
|------|-----|--------|
| `Skia` | 不需要 | **必传** — 从 `useSkia()` 获取 |
| `tooltip`（返回 ReactNode） | DOM 元素 | RN View |
| `className` | CSS 类名 | 不支持 — 使用 `style` |

## 许可证

与 [semiotic](https://github.com/nteract/semiotic) 一致。
