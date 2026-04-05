import { useCallback } from "react"

export interface GestureCallbacks {
  onTap: (x: number, y: number) => void
  onPanUpdate: (x: number, y: number) => void
  onPanEnd: () => void
}

/**
 * Connects gesture events to semiotic's math-based hit testing.
 * Takes scene nodes and a hit test function, returns gesture callbacks.
 */
export function useGestureHandlers(
  scene: any[],
  hoverRadius: number,
  findNearestNode: (
    scene: any[],
    px: number,
    py: number,
    maxDist: number,
  ) => any,
  onObservation?: (event: any) => void,
  onClick?: (datum: any, coords: { x: number; y: number }) => void,
): GestureCallbacks {
  const onTap = useCallback(
    (x: number, y: number) => {
      const hit = findNearestNode(scene, x, y, hoverRadius)
      if (hit) {
        onClick?.(hit.node.datum, { x, y })
        onObservation?.({ type: "click", datum: hit.node.datum, x, y })
      }
    },
    [scene, hoverRadius, findNearestNode, onClick, onObservation],
  )

  const onPanUpdate = useCallback(
    (x: number, y: number) => {
      const hit = findNearestNode(scene, x, y, hoverRadius)
      if (hit) {
        onObservation?.({ type: "hover", datum: hit.node.datum, x, y })
      }
    },
    [scene, hoverRadius, findNearestNode, onObservation],
  )

  const onPanEnd = useCallback(() => {
    onObservation?.({ type: "hover-end" })
  }, [onObservation])

  return { onTap, onPanUpdate, onPanEnd }
}
