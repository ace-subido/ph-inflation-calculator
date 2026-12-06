import { describe, expect, it } from "vitest"
import InflationCalculator from "./InflationCalculator"

describe(".calculate()", () => {
  it("compounds BSP's annual rates after the base year through the comparison year", () => {
    const calculator = new InflationCalculator({
      baseYear: 2022,
      indexYear: 2025,
      baseAmount: 5000,
    })

    calculator.calculate()

    expect(calculator.indexAmount).toBe(5562.58)
    expect(calculator.percentageIncrease).toBe(11.25)
  })

  it("returns the same amount when both years match", () => {
    const calculator = new InflationCalculator({
      baseYear: 2025,
      indexYear: 2025,
      baseAmount: 5000,
    })

    calculator.calculate()

    expect(calculator.indexAmount).toBe(5000)
    expect(calculator.percentageIncrease).toBe(0)
  })

  it("handles deflation in the historical BSP series", () => {
    const calculator = new InflationCalculator({
      baseYear: 1958,
      indexYear: 1959,
      baseAmount: 5000,
    })

    calculator.calculate()

    expect(calculator.indexAmount).toBe(4960)
    expect(calculator.percentageIncrease).toBe(-0.8)
  })
})
