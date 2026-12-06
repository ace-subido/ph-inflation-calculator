import { Component } from "react"

import inflationData from "../data/inflation.json"
import InflationCalculator from "../models/InflationCalculator"
import YearSelect from "./YearSelect"
import CalculatorResult from "./CalculatorResult"

const yearList = inflationData.data
const latestYear = yearList.at(-1).year
const moneyFormat = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
})
const percentageFormat = new Intl.NumberFormat("en-PH", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

class Calculator extends Component {
  state = {
    baseAmount: "",
    baseYear: 1970,
    comparisonYear: latestYear,
  }

  handleInputChange = (event) => {
    const { name, value } = event.target
    const number = Number(value)
    if (!Number.isFinite(number) || number < 0) return

    if (name === "baseYear") {
      this.setState(({ comparisonYear }) => ({
        baseYear: number,
        comparisonYear: Math.max(number, comparisonYear),
      }))
      return
    }

    this.setState({ [name]: name === "baseAmount" ? value : number })
  }

  render() {
    const { baseAmount, baseYear, comparisonYear } = this.state
    const comparisonYearList = yearList.filter(({ year }) => year >= baseYear)
    const calculation = new InflationCalculator({
      baseAmount,
      baseYear,
      indexYear: comparisonYear,
    })
    calculation.calculate()
    const { indexAmount, percentageIncrease } = calculation

    return (
      <div className="Calculator">
        <form onSubmit={(event) => event.preventDefault()}>
          <div className="Calculator-baseInputs">
            In
            <YearSelect
              name="baseYear"
              label="Base year"
              value={baseYear}
              inflationPoints={yearList}
              changeEventHandler={this.handleInputChange}
            />
            you could buy a basket of goods for
            <div className="amount-input">
              <span className="amount-input-sign">₱</span>
              <input
                aria-label="Amount in Philippine pesos"
                type="number"
                name="baseAmount"
                min="0"
                step="any"
                placeholder="0"
                value={baseAmount}
                onChange={this.handleInputChange}
              />
            </div>
          </div>
          <div className="Calculator-indexInputs">
            In
            <YearSelect
              name="comparisonYear"
              label="Comparison year"
              value={comparisonYear}
              inflationPoints={comparisonYearList}
              changeEventHandler={this.handleInputChange}
            />
            the same basket would cost about
            <CalculatorResult
              calculatedAmount={moneyFormat.format(indexAmount)}
              percentageAmount={percentageFormat.format(Math.abs(percentageIncrease))}
              change={percentageIncrease < 0 ? "decrease" : "increase"}
            />
          </div>
        </form>
      </div>
    )
  }
}

export default Calculator
