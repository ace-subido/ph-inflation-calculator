import { BASE_URL } from "../constants/LinkConstants"
import inflationData from "../data/inflation.json"

const firstYear = inflationData.data[0].year
const latestYear = inflationData.data.at(-1).year

const Notes = () => (
  <div className="Notes">
    <p>
      Estimates use annual average headline inflation for the Philippines from {firstYear} to {latestYear}.
      The calculator combines annual changes after the base year through the comparison year.
    </p>
    <p>
      Source data is compiled by the Philippine Statistics Authority and published by the Bangko Sentral ng Pilipinas.
      {" "}<a href="https://www.bsp.gov.ph/Statistics/Prices/infrate2018.xls">Download the BSP historical inflation workbook</a>.
    </p>
    <footer>
      Philippine Inflation Calculator &middot;&nbsp;
      <a href={BASE_URL}>Ace Subido</a>
    </footer>
  </div>
)

export default Notes
