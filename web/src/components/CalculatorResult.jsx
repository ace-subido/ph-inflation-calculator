const CalculatorResult = ({ calculatedAmount, percentageAmount, change }) => {
  return(
    <div className="CalculatorResult">
      &nbsp;<strong>{calculatedAmount}</strong>
      &nbsp;(<strong>{percentageAmount}%</strong> {change})
    </div>
  )
}

export default CalculatorResult
