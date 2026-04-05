import { useState, useEffect } from "react"
import { AccessibilityInfo } from "react-native"

/**
 * Hook that detects if the user prefers reduced motion.
 * Returns false on server/non-RN environments.
 */
export function useNativeReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduced)
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduced)
    return () => sub.remove()
  }, [])

  return reduced
}
