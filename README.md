# Philippine Inflation Calculator

Estimate how the cost of a basket of goods changed between two years in the Philippines. The calculator uses national annual-average headline inflation from 1958 through 2025. [BSP historical inflation workbook](https://www.bsp.gov.ph/Statistics/Prices/infrate2018.xls)

The Philippine Statistics Authority compiles the data, and the Bangko Sentral ng Pilipinas (BSP) publishes it. The figures in [inflation.json](web/src/data/inflation.json) match the workbook’s **Annual** sheet (2018 CPI base) and were cross-checked against the **Annual PHL** sheet, **Inflation (2018 = 100), All Items** column, in BSP’s CPI workbook. [BSP historical CPI workbook](https://www.bsp.gov.ph/Statistics/Prices/prices2018.xls)

The calculator compounds the published annual rates from the year after the base year through the comparison year. For future updates, use the **Annual** sheet and add years once BSP publishes a complete calendar year. BSP’s current table also shows a running average for the year in progress. [BSP Table 34](https://www.bsp.gov.ph/statistics/Prices/tab34_inf_2018_data.aspx)

See the [web app README](web/README.md) for development and deployment commands.
