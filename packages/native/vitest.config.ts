import { defineConfig } from "vitest/config"
import path from "path"

export default defineConfig({
  resolve: {
    alias: {
      "react-native": path.resolve(__dirname, "src/__mocks__/react-native.ts"),
      "@shopify/react-native-skia": path.resolve(__dirname, "src/__mocks__/@shopify/react-native-skia.ts"),
      "react-native-gesture-handler": path.resolve(__dirname, "src/__mocks__/react-native-gesture-handler.ts"),
    },
  },
  test: {
    include: ["src/**/*.test.{ts,tsx}"],
    exclude: ["**/node_modules/**"],
  },
})
