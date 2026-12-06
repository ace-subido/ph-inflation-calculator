const YearSelect = ({
  name,
  inflationPoints,
  label,
  value,
  changeEventHandler
}) => {
  const options = inflationPoints.map((inflationPoint) => {
    return(
      <option key={inflationPoint.year} value={inflationPoint.year}>
        {inflationPoint.year}
      </option>
    )
  })

  return(
    <select
      name={name}
      aria-label={label}
      value={value}
      onChange={changeEventHandler}
    >
      {options}
    </select>
  )
}

export default YearSelect;
