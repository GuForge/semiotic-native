import React, { createContext, useContext, useMemo } from "react"

export interface NativeTheme {
  colors: {
    primary: string
    background: string
    text: string
    textSecondary: string
    border: string
    grid: string
    categorical: string[]
  }
  font: {
    family: string
    size: number
  }
  tooltip: {
    background: string
    text: string
    borderRadius: number
    fontSize: number
  }
}

export const LIGHT_THEME: NativeTheme = {
  colors: {
    primary: "#007bff",
    background: "#ffffff",
    text: "#333333",
    textSecondary: "#666666",
    border: "#e0e0e0",
    grid: "#e0e0e0",
    categorical: ["#4e79a7", "#f28e2b", "#e15759", "#76b7b2", "#59a14f", "#edc948", "#b07aa1", "#ff9da7", "#9c755f", "#bab0ac"],
  },
  font: { family: "system", size: 12 },
  tooltip: { background: "rgba(0,0,0,0.8)", text: "#ffffff", borderRadius: 4, fontSize: 12 },
}

export const DARK_THEME: NativeTheme = {
  colors: {
    primary: "#4dabf7",
    background: "#1a1a2e",
    text: "#e0e0e0",
    textSecondary: "#a0a0a0",
    border: "#333355",
    grid: "#333355",
    categorical: ["#4e79a7", "#f28e2b", "#e15759", "#76b7b2", "#59a14f", "#edc948", "#b07aa1", "#ff9da7", "#9c755f", "#bab0ac"],
  },
  font: { family: "system", size: 12 },
  tooltip: { background: "rgba(255,255,255,0.9)", text: "#1a1a2e", borderRadius: 4, fontSize: 12 },
}

const ThemeContext = createContext<NativeTheme>(LIGHT_THEME)

export interface NativeThemeProviderProps {
  theme?: "light" | "dark" | NativeTheme
  children: React.ReactNode
}

export function NativeThemeProvider({ theme = "light", children }: NativeThemeProviderProps) {
  const resolved = useMemo(() => {
    if (typeof theme === "string") {
      return theme === "dark" ? DARK_THEME : LIGHT_THEME
    }
    return { ...LIGHT_THEME, ...theme }
  }, [theme])

  return <ThemeContext.Provider value={resolved}>{children}</ThemeContext.Provider>
}

export function useNativeTheme(): NativeTheme {
  return useContext(ThemeContext)
}
