// @vitest-environment jsdom
import { act } from "react"
import { createRoot } from "react-dom/client"
import { afterEach, beforeEach, expect, it } from "vitest"
import Calculator from "./Calculator"

let container
let root

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
  act(() => root.render(<Calculator />))
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  delete globalThis.IS_REACT_ACT_ENVIRONMENT
})

it("offers complete BSP years through 2025 and defaults to the latest year", () => {
  const baseYear = container.querySelector('[name="baseYear"]')
  const comparisonYear = container.querySelector('[name="comparisonYear"]')

  expect(baseYear.options[0].value).toBe("1958")
  expect(comparisonYear.value).toBe("2025")
  expect(comparisonYear.options[comparisonYear.options.length - 1].value).toBe("2025")
  expect(Array.from(baseYear.options, ({ value }) => Number(value))).toEqual(
    Array.from({ length: 68 }, (_, index) => 1958 + index)
  )
})

it("keeps the comparison year valid when the base year moves forward", () => {
  const baseYear = container.querySelector('[name="baseYear"]')
  const comparisonYear = container.querySelector('[name="comparisonYear"]')

  act(() => {
    comparisonYear.value = "2000"
    comparisonYear.dispatchEvent(new Event("change", { bubbles: true }))
  })
  expect(comparisonYear.value).toBe("2000")

  act(() => {
    baseYear.value = "2025"
    baseYear.dispatchEvent(new Event("change", { bubbles: true }))
  })
  expect(comparisonYear.value).toBe("2025")
  expect(container.querySelector(".CalculatorResult").textContent).toContain("0.00%")
})
