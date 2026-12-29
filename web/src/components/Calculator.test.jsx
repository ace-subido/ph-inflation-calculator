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

it("lets the user type an amount from an empty field and clear it again", () => {
  const amount = container.querySelector('[name="baseAmount"]')
  const baseYear = container.querySelector('[name="baseYear"]')
  const result = container.querySelector(".CalculatorResult strong")
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set

  expect(amount.value).toBe("")
  expect(amount.placeholder).toBe("0")

  act(() => {
    baseYear.value = "2024"
    baseYear.dispatchEvent(new Event("change", { bubbles: true }))
    setValue.call(amount, "1234.50")
    amount.dispatchEvent(new Event("input", { bubbles: true }))
  })
  expect(amount.value).toBe("1234.50")
  expect(result.textContent).toBe("₱1,255.49")

  act(() => {
    setValue.call(amount, "")
    amount.dispatchEvent(new Event("input", { bubbles: true }))
  })
  expect(amount.value).toBe("")
  expect(result.textContent).toBe("₱0.00")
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

it("keeps the same result for matching years after moving both years back and forward", () => {
  const baseYear = container.querySelector('[name="baseYear"]')
  const comparisonYear = container.querySelector('[name="comparisonYear"]')
  const amount = container.querySelector('[name="baseAmount"]')
  const result = container.querySelector(".CalculatorResult")
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set
  const changeYear = (select, year) => {
    select.value = year
    select.dispatchEvent(new Event("change", { bubbles: true }))
  }

  act(() => {
    changeYear(baseYear, "2019")
    setValue.call(amount, "500")
    amount.dispatchEvent(new Event("input", { bubbles: true }))
    changeYear(comparisonYear, "2019")
  })
  expect(result.textContent).toContain("₱500.00")
  expect(result.textContent).toContain("0.00%")
  const initialResult = result.textContent

  act(() => {
    changeYear(baseYear, "2018")
  })
  expect(comparisonYear.value).toBe("2019")

  act(() => {
    changeYear(comparisonYear, "2018")
  })
  expect(result.textContent).toContain("₱500.00")
  expect(result.textContent).toContain("0.00%")

  act(() => {
    changeYear(baseYear, "2019")
  })
  expect(comparisonYear.value).toBe("2019")
  expect(result.textContent).toBe(initialResult)
})
