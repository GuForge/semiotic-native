import React, { useMemo } from "react"
import { View, StyleSheet } from "react-native"
import { Canvas } from "@shopify/react-native-skia"
import { GestureDetector, Gesture } from "react-native-gesture-handler"
import { SkiaCanvasContext } from "../adapter/SkiaCanvasContext"

export interface NativeFrameProps {
  width: number
  height: number
  margin: { top: number; right: number; bottom: number; left: number }
  Skia: any
  /** Called during each Skia render pass with an adapted canvas context */
  renderChart: (
    ctx: SkiaCanvasContext,
    chartWidth: number,
    chartHeight: number,
  ) => void
  onTap?: (x: number, y: number) => void
  onPanUpdate?: (x: number, y: number) => void
  onPanEnd?: () => void
  onPinch?: (scale: number, focalX: number, focalY: number) => void
  enablePinch?: boolean
  style?: any
  accessibilityLabel?: string
  children?: React.ReactNode
}

export function NativeFrame(props: NativeFrameProps) {
  const {
    width,
    height,
    margin,
    Skia,
    renderChart,
    onTap,
    onPanUpdate,
    onPanEnd,
    onPinch,
    enablePinch = false,
    style,
    accessibilityLabel,
    children,
  } = props

  const chartWidth = width - margin.left - margin.right
  const chartHeight = height - margin.top - margin.bottom

  const tap = useMemo(() => {
    if (!onTap) return null
    return Gesture.Tap().onEnd(({ x, y }: any) => {
      onTap(x - margin.left, y - margin.top)
    })
  }, [onTap, margin.left, margin.top])

  const pan = useMemo(() => {
    if (!onPanUpdate) return null
    return Gesture.Pan()
      .onUpdate(({ x, y }: any) =>
        onPanUpdate(x - margin.left, y - margin.top),
      )
      .onEnd(() => onPanEnd?.())
  }, [onPanUpdate, onPanEnd, margin.left, margin.top])

  const pinch = useMemo(() => {
    if (!enablePinch || !onPinch) return null
    return Gesture.Pinch().onUpdate(
      ({ scale, focalX, focalY }: any) => {
        onPinch(scale, focalX, focalY)
      },
    )
  }, [enablePinch, onPinch])

  const composed = useMemo(() => {
    const gestures = [tap, pan, pinch].filter(Boolean) as any[]
    if (gestures.length === 0) return null
    if (gestures.length === 1) return gestures[0]
    return Gesture.Simultaneous(...gestures)
  }, [tap, pan, pinch])

  // Skia Canvas renders declaratively. The renderChart callback will be
  // invoked via a Picture or imperative draw in the actual RN integration.
  // For now, the Canvas children slot is where Skia declarative nodes go.
  const canvasElement = (
    <Canvas style={[{ width, height }, style]} />
  )

  return (
    <View
      style={styles.container}
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
    >
      {composed ? (
        <GestureDetector gesture={composed}>{canvasElement}</GestureDetector>
      ) : (
        canvasElement
      )}
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { position: "relative" },
})
