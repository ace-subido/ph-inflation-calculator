# Philippine Inflation Calculator

## Updating inflation data

- Start with the [BSP historical inflation workbook](https://www.bsp.gov.ph/Statistics/Prices/infrate2018.xls). Use the **Annual** sheet for nationwide headline inflation, expressed as percentages on the 2018 CPI base. The Philippine Statistics Authority compiles the data and BSP publishes it.
- Cross-check the values against the **Annual PHL** sheet in the [BSP historical CPI workbook](https://www.bsp.gov.ph/Statistics/Prices/prices2018.xls). Use the **All Items** column under **Inflation (2018 = 100)**. For recent years, also check [BSP Table 34](https://www.bsp.gov.ph/statistics/Prices/tab34_inf_2018_data.aspx).
- Add a year only after December is published and BSP reports the full calendar-year average. Table 34 also displays partial-year averages.
- Update [web/src/data/inflation.json](web/src/data/inflation.json) with the published precision. Keep one row per year in ascending order, and document any revisions to earlier years. Update the coverage in [README.md](README.md) and the expected years and calculation examples in the tests.
- Run `npm ci`, `npm test`, and `npm run build` from `web/`. Confirm the calculator defaults to the latest complete year and gives 0% change when the years match.
