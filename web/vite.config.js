import react from "@vitejs/plugin-react"
import { defineConfig } from "vitest/config"

export default defineConfig({
  base: "/ph-inflation-calculator/",
  plugins: [react()],
  build: {
    outDir: "build",
  },
  test: {
    include: ["src/**/*.test.{js,jsx}"],
  },
})
