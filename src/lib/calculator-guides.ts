export type CalculatorGuide = {
  lastUpdated: string;
  sourceNote: string;
  explanation: string[];
};

// Keep source verification status explicit until the existing figures have been checked.
export const calculatorGuides: Record<string, CalculatorGuide> = {
  "india-new-vs-old-tax-regime-calculator": {
    lastUpdated: "2026-12-25", sourceNote: "Income Tax Department calculator and new-Act transition guidance are linked below. These references explain the official framework; they do not validate every configured model assumption.",
    explanation: [
      "The two outputs are scenarios from the existing new- and old-regime calculations. Both use the same annual gross salary or CTC input. The second field accepts one combined old-regime deductions amount; it does not ask which deductions make up that amount or verify eligibility.",
      "The current model assumes basic pay is 40% of gross and estimates employee EPF at 12% of that amount. It counts modeled EPF toward its old-regime 80C limit, while the user-entered combined deduction is passed separately. This can produce interactions or double counting that the form cannot reconcile. No employer documents, residence status, age-related tax case, other income or special provision is checked.",
      "The tool’s data has been labeled FY 2026-27 and its explanatory text uses legacy section references. The Income Tax Department states that Tax Year 2026-27 applies under the Income Tax Act, 2025 to FY 2026-27 income, while AY 2026-27 is a separate old-Act filing period for FY 2025-26 income. Those labels are not interchangeable. This page does not certify that every configured rate, rebate or deduction is correct for either framework. Compare the scenario with the official calculator and guidance before making a tax decision.",
      "Worked example: with the displayed ₹18,00,000 salary and ₹3,50,000 combined old-regime deduction input, the current model shows ₹1,50,800 new-regime tax and ₹2,14,843 old-regime tax. Its modeled monthly in-hand values are ₹1,30,233 and ₹1,24,896. These are outputs of the existing code, not official tax results."
    ]
  },
  "india-epf-calculator": {
    lastUpdated: "2026-12-25", sourceNote: "EPFO guidance and official Government of India announcements on interest and the mandatory coverage ceiling are linked below. The announcements do not validate every projection assumption.",
    explanation: [
      "The projection starts with monthly basic pay plus DA, current balance, current age and retirement age. It applies the entered annual increment once each modeled year. The editable annual interest assumption is divided by 12 and applied to the balance each modeled month; one selected rate is used for the entire projection.",
      "The code adds the modeled employee 12% share to EPF and estimates the employer EPF share after an 8.33% EPS allocation capped at ₹15,000 of monthly wages. That EPS cap is distinct from the statutory wage ceiling for mandatory EPF coverage. Government announcements report a ₹25,000 mandatory coverage ceiling effective 17 September 2026; the projection does not determine coverage eligibility or establish how each current EPS case applies. Check current scheme guidance and payroll records.",
      "The result is not an EPFO account statement. Actual membership, employer contributions, scheme rules, credited interest and account history may differ. EPFO interest is declared by financial year, so applying one rate over decades is only a scenario. The displayed default interest value is editable and should not be read as a guaranteed future rate.",
      "Worked example: with the default ₹50,000 monthly basic plus DA, age 28 to 58, zero opening balance, 6% annual increment and 8.25% entered rate, the current model projects ₹3,34,20,169. This is the output of the existing monthly projection logic."
    ]
  },
  "uae-gratuity-calculator": {
    lastUpdated: "2026-12-25", sourceNote: "UAE Federal Decree-Law No. 33 of 2021 and MoHRE worker guidance are linked below. They describe legal scope and entitlements; they do not validate this calculator’s misconduct toggle or every worker case.",
    explanation: [
      "The form accepts last monthly basic salary, service years, extra months and a checkbox labeled for serious misconduct. The current model divides basic salary by 30, applies 21 modeled days per year through year five and 30 days per year after year five, prorates entered months, and caps the amount at 24 monthly basic salaries. Less than one modeled year returns zero.",
      "The checkbox currently sets the result to zero. Do not treat that behavior as a general legal rule or an eligibility decision. Article 39 of Federal Decree-Law No. 33 of 2021 describes dismissal as a disciplinary sanction while preserving the worker’s gratuity right. Individual legal outcomes still depend on the facts and applicable law; this calculator does not assess them.",
      "The standard formula under Article 51 applies to the specified full-time foreign-worker category; the law separately addresses nationals, other work patterns and alternative systems. This tool does not determine worker category, contract type, unpaid absence, scheme participation, qualifying service or all free-zone and employment circumstances. It is not an employer settlement statement.",
      "Worked example: with AED 10,000 monthly basic and 8 years entered, the existing model shows 195 days and AED 65,000 when the checkbox is off. Verify eligibility and the applicable calculation with MoHRE guidance and employment records."
    ]
  },
  "singapore-cpf-calculator": {
    lastUpdated: "2026-12-25", sourceNote: "CPF Board 2026 contribution rates, Ordinary Wage ceiling and Additional Wage ceiling guidance; standard full rates for Citizens and PRs from year three onward are modeled, with stated wage-band, Additional Wage and rounding limits.",
    explanation: [
      "This page describes the specialist calculator’s 2026 monthly Ordinary Wage estimate. The calculator takes a monthly wage and age band, caps the wage at S$8,000, and applies the standard full employee and employer rates represented in the model. It does not include all CPF eligibility and wage-band rules.",
      "CPF Board rules vary by citizenship or PR year, age and total wage band, and apply payroll rounding. The tool does not accept citizenship/PR year, lower wage band or Additional Wage inputs and does not round contributions as CPF Board does. It is a simplified estimate, not a CPF contribution notice.",
      "Worked example: at S$6,000 monthly ordinary wages and age 55 and below, the model gives S$1,200 employee share and S$1,020 employer share before payroll rounding. Confirm the rate table, wages and applicable 2026 or 2027 rules with CPF Board and the employer before relying on an actual payroll amount."
    ]
  },
  "bonus-calculator": {
    lastUpdated: "2026-12-01", sourceNote: "2026 IRS Publication 15 and Social Security Administration 2026 contribution and benefit base; see linked official sources on the page.",
    explanation: [
      "The tool calculates a gross bonus from annual salary and percentage or accepts a custom amount. Its withholding estimate uses 2026 federal supplemental wage percentage rates, Social Security and Medicare assumptions, and an optional user-entered state/local percentage. All entries are processed in the browser.",
      "This is a simplified estimate. Payroll may use another permitted federal method, state and local rules vary, and a final tax return includes details not represented here. Year-to-date wage inputs affect payroll withholding thresholds. Confirm the year's limits and your payroll records before relying on an estimate.",
      "Worked example: $60,000 annual salary × 10% = $6,000 gross bonus. With no earlier wages or supplemental pay, the calculator estimates federal withholding of $1,320, Social Security of $372, Medicare of $87, and take-home of $4,221 before optional state/local withholding."
    ]
  },
  "salary-raise-calculator": {
    lastUpdated: "2026-12-25", sourceNote: "No single tax authority applies to this multi-country comparison. Each result uses its selected country’s built-in salary model; follow the country links below for that model’s official references and limitations.",
    explanation: [
      "Choose a country and enter current annual salary and a raise percentage. The tool calculates a modeled new gross salary, sends the before-and-after gross amounts through that country’s built-in default calculation, and displays net before, net after, annual and monthly net increase, and the modeled share of gross raise retained. Choosing another country resets salary to that country’s configured sample amount.",
      "The tool does not collect a complete personal tax profile. It uses default country settings, such as the configured US filing status and state rate, Canada province, or Singapore CPF and age settings, and does not model every deduction, benefit, household detail or payroll treatment. Results inherit limitations from the selected country page. In particular, the Singapore salary page documents its CPF ceiling and fixed relief limits, and the Ireland page documents its simplified annual PRSI assumption.",
      "Worked example: with the default UK selection, £50,000 annual salary and 10% raise, the current model changes gross salary to £55,000 and net from £39,520 to £42,457. It displays an annual net increase of £2,938 and about £245 per month. These are model outputs, not a payroll quote or decision about whether a raise is worthwhile."
    ]
  },
  "hourly-to-salary-calculator": {
    lastUpdated: "2026-12-25", sourceNote: "No tax source applies: this is a gross-pay conversion. Verify contractual work hours and paid weeks with your employer.",
    explanation: [
      "Choose hourly-to-salary or salary-to-hourly mode. Enter hourly rate or annual salary, hours per week and paid weeks per year. Hourly-to-annual multiplies rate by hours and weeks; salary-to-hourly divides annual salary by hours times weeks. The page also derives monthly as annual divided by 12, weekly as annual divided by paid weeks, and daily as annual divided by paid weeks times five.",
      "All outputs are gross, before-tax arithmetic based on the schedule entered. The daily figure uses a five-day-per-week convention; it does not infer a shift length from hours per week. Overtime, bonuses, commissions, paid holidays, unpaid leave and schedule changes are not modeled. Enter positive hours and weeks for meaningful weekly, daily and hourly results.",
      "Worked example: at $25 per hour, 40 hours per week and 52 paid weeks, the model shows $52,000 annual, about $4,333 monthly, $1,000 weekly and $200 per five-day-convention workday. These are schedule-based gross equivalents, not a payslip."
    ]
  }
};
