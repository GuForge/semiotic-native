import { describe, it, expect } from "vitest"
import { LIGHT_THEME, DARK_THEME } from "../NativeThemeProvider"

describe("NativeTheme", () => {
  it("LIGHT_THEME has required fields", () => {
    expect(LIGHT_THEME.colors.primary).toBeDefined()
    expect(LIGHT_THEME.colors.categorical).toHaveLength(10)
    expect(LIGHT_THEME.font.size).toBe(12)
  })

  it("DARK_THEME has dark colors", () => {
    expect(DARK_THEME.colors.background).toBe("#1a1a2e")
    expect(DARK_THEME.colors.text).toBe("#e0e0e0")
  })

  it("themes have matching structure", () => {
    const lightKeys = Object.keys(LIGHT_THEME.colors).sort()
    const darkKeys = Object.keys(DARK_THEME.colors).sort()
    expect(lightKeys).toEqual(darkKeys)
  })
})
