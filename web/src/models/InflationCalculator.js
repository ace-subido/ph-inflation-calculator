import inflationData from "../data/inflation.json"

class InflationCalculator {
  constructor({ baseAmount, baseYear, indexYear }) {
    this.baseAmount = Number(baseAmount)
    this.baseYear = baseYear
    this.indexYear = indexYear
  }

  calculate() {
    // Each rate compares its year's average prices with the previous year's.
    const factor = inflationData.data
      .filter(({ year }) => year > this.baseYear && year <= this.indexYear)
      .reduce((total, { value }) => total * (1 + value / 100), 1)

    this.indexAmount = Number((this.baseAmount * factor).toFixed(2))
    this.percentageIncrease = Number(((factor - 1) * 100).toFixed(2))
  }
}

export default InflationCalculator
