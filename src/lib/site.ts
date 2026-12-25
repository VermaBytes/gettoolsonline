export const siteConfig = {
  name: "GetToolix",
  tagline: "Free online tools for work, study and everyday tasks",
  description: "Free online image, PDF, text, calculator, SEO, salary and tax tools. Fast, simple browser-based utilities for everyday tasks.",
  url: "https://www.gettoolix.online",
  email: "gettolix@gmail.com",
  youtubeChannelUrl: "https://www.youtube.com/@shobhitverma-m3h?sub_confirmation=1"
};

import type { FlagCode } from "@/components/Flag";

/** Any string works — new categories need no code change. */
export type ToolCategory = string;

export type ToolDef = {
  slug: string;
  name: string;
  category: ToolCategory;
  /** Country flag shown in the card corner, or "global" for tools that work anywhere. */
  flag: FlagCode;
  short: string;
  title: string;
  description: string;
  keywords: string[];
  intro: string;
  steps: string[];
  formula: string;
  example: string;
  faqs: { q: string; a: string }[];
  related: string[];
};

export const tools: ToolDef[] = [
  {
    slug: "india-new-vs-old-tax-regime-calculator",
    name: "New vs Old Tax Regime Calculator (India)",
    category: "India",
    flag: "in",
    short: "Compare modeled tax and monthly in-hand pay under both regimes.",
    title: "India New vs Old Tax Regime Calculator",
    description: "Compare modeled Indian tax under the new and old regimes. Enter annual salary and one combined old-regime deductions amount to view estimated tax and monthly in-hand pay.",
    keywords: ["new vs old tax regime calculator", "income tax calculator india 2026-27", "which tax regime is better", "old regime vs new regime", "tax saving calculator india"],
    intro: "Compare the calculator’s modeled new- and old-regime tax for one annual gross salary or CTC input. Enter one combined amount for old-regime deductions, then review each modeled tax total and monthly in-hand amount. The result is a scenario based on the code’s assumptions, not a verified tax filing or personalized regime recommendation.",
    steps: ["Enter annual gross salary or CTC.", "Enter one combined old-regime deductions amount; the calculator does not collect or verify each deduction separately.", "Compare modeled tax and monthly in-hand results for both regimes.", "Review the assumptions and confirm the applicable tax treatment with official guidance before making a decision."],
    formula: "The model applies each regime’s configured standard deduction and tax brackets, its rebate and surcharge assumptions, 4% cess, and the modeled EPF amount. The old-regime input is one combined amount; it is not an eligibility check.",
    example: "With the default ₹18,00,000 salary and ₹3,50,000 combined old-regime deduction input, the current model shows ₹1,50,800 new-regime tax and ₹2,14,843 old-regime tax. Its monthly in-hand outputs are ₹1,30,233 and ₹1,24,896 respectively.",
    faqs: [
      { q: "What does this calculator compare?", a: "It compares modeled tax and monthly in-hand results for the new and old regime using the same annual salary or CTC input." },
      { q: "Can I enter HRA, 80C and home-loan deductions separately?", a: "No. The calculator has one combined old-regime deductions field and does not verify the type, eligibility or amount of individual claims." },
      { q: "How does the model treat EPF?", a: "It estimates employee EPF from an assumed 40% basic-pay share at 12% and counts that modeled amount toward its old-regime 80C limit. The separate combined deduction input can interact with that assumption; the calculator does not reconcile actual payroll documents." },
      { q: "Which tax year does this comparison use?", a: "The page is intended for the displayed 2026-27 model assumptions. Tax Year 2026-27 under the Income Tax Act, 2025 and AY 2026-27 under the earlier Act refer to different income periods; confirm which framework applies to your income." }
    ],
    related: ["india-epf-calculator"]
  },
  {
    slug: "india-epf-calculator",
    name: "EPF Calculator (India)",
    category: "India",
    flag: "in",
    short: "Project your Employees' Provident Fund corpus at retirement.",
    title: "India EPF Calculator: Project Your PF Corpus",
    description: "Project an EPF corpus using monthly basic pay plus DA, age, retirement age, current balance, annual increment and an editable interest assumption. Estimate only.",
    keywords: ["epf calculator", "pf calculator", "provident fund calculator", "epf maturity calculator", "epf interest calculator"],
    intro: "Project a scenario for your EPF corpus using monthly basic pay plus dearness allowance, current and retirement ages, current balance, annual increment and an editable interest assumption. The result is a mathematical projection using one selected rate over the modeled period, not an EPFO account statement or a promise of future returns.",
    steps: ["Enter monthly basic pay plus dearness allowance and your current EPF balance.", "Enter current age and planned retirement age.", "Set the annual increment and interest-rate assumptions.", "Review the projected corpus, modeled contributions and estimated interest."],
    formula: "Each modeled month adds employee EPF at 12% of entered monthly basic plus DA and the modeled employer EPF portion after an EPS allocation of 8.33% up to the code’s ₹15,000 EPS wage cap. The current balance then grows at the entered annual rate divided by 12; the entered increment is applied once each modeled year.",
    example: "With the default ₹50,000 monthly basic plus DA, age 28 to 58, zero starting balance, 6% annual increment and 8.25% entered rate, the current model projects ₹3,34,20,169 after 30 years.",
    faqs: [
      { q: "Is the interest rate fixed for the whole projection?", a: "The calculator uses one editable annual interest assumption throughout the projection and divides it by 12 for monthly growth. EPFO declarations and your account history can differ by year." },
      { q: "How does the model distinguish EPF and EPS?", a: "It adds the employee 12% share to EPF and estimates the employer EPF portion after an 8.33% EPS allocation capped at ₹15,000 of monthly wages. It does not reproduce every membership, employer or scheme case." },
      { q: "Does this projection match my EPFO account?", a: "No. It is a projection based on the inputs and assumptions shown, not an account statement or official EPFO calculation." }
    ],
    related: ["india-new-vs-old-tax-regime-calculator"]
  },
  {
    slug: "uae-gratuity-calculator",
    name: "UAE Gratuity Calculator",
    category: "Gulf & Asia",
    flag: "ae",
    short: "Estimate an end-of-service amount from basic salary and service time.",
    title: "UAE Gratuity Calculator: Estimate End-of-Service Benefits",
    description: "Estimate a UAE end-of-service amount from monthly basic salary and service time. Review eligibility and calculator limitations against current official guidance.",
    keywords: ["uae gratuity calculator", "end of service calculator uae", "dubai gratuity calculator", "uae labour law gratuity", "eosb calculator"],
    intro: "Estimate a modeled UAE end-of-service amount from the last monthly basic salary and service period entered. The calculator uses a simplified day-count method and is not an eligibility decision or settlement statement. Worker category, contract terms and applicable scheme can change the legal result.",
    steps: ["Enter the last monthly basic salary, not the full package.", "Enter completed years and extra months of service.", "Review the misconduct checkbox limitation before interpreting the result.", "Compare the estimate with the applicable official guidance and employment records."],
    formula: "The current model converts monthly basic salary to a daily amount using basic ÷ 30, applies 21 modeled days per year through year five and 30 days per year after that, prorates entered months, and caps the result at 24 monthly basic salaries. The misconduct checkbox currently sets the result to zero; that behavior is not a general legal rule.",
    example: "With AED 10,000 monthly basic salary and 8 years entered, the current model shows 195 days and AED 65,000 before any checkbox adjustment.",
    faqs: [
      { q: "Does this estimate use basic or total salary?", a: "The input is last monthly basic salary; allowances are not entered by this calculator." },
      { q: "Does the calculator cover every UAE worker and scheme?", a: "No. It does not determine legal eligibility or model every worker category, work pattern, alternative savings scheme or contract circumstance." },
      { q: "What does the serious-misconduct checkbox do?", a: "In the current implementation, selecting it sets the estimate to zero. This is only the tool’s behavior and must not be treated as a general legal rule; verify the circumstances under applicable law." },
      { q: "How does the estimate handle partial service and the cap?", a: "It prorates entered extra months using its day-count method and caps the modeled amount at 24 monthly basic salaries. Actual treatment depends on the applicable rules and records." }
    ],
    related: ["salary-raise-calculator"]
  },
  {
    slug: "singapore-cpf-calculator",
    name: "Singapore CPF Calculator",
    category: "Gulf & Asia",
    flag: "sg",
    short: "Estimate 2026 employee deductions and employer CPF from monthly wages and age.",
    title: "Singapore CPF Calculator: Employee & Employer Contributions",
    description: "Estimate Singapore CPF employee and employer contributions from monthly wages and age band. Review the wage ceiling and assumptions, then check current CPF Board rules.",
    keywords: ["Singapore CPF Calculator", "CPF Contribution Calculator", "CPF Employer Contribution", "CPF Employee Contribution", "Singapore CPF Rates 2026"],
    intro: "Estimate monthly CPF contributions from ordinary wages using the calculator’s standard 2026 rates for Singapore Citizens and permanent residents from their third year of PR status. Enter monthly gross wages and an age band; the model caps the wage at S$8,000 and shows the employee share, employer share and combined amount.",
    steps: ["Enter gross monthly ordinary wages in Singapore dollars.", "Select the employee’s age band.", "Review the modeled employee deduction, employer contribution and total CPF credit.", "Compare the result with current CPF Board guidance for the applicable worker category and pay period."],
    formula: "Modeled employee share = min(monthly wage, S$8,000) × the selected 2026 employee rate. Modeled employer share = min(monthly wage, S$8,000) × the selected 2026 employer rate.",
    example: "For S$6,000 in monthly ordinary wages and the 55-and-below age band, the displayed 2026 model gives S$1,200 employee CPF (20%) and S$1,020 employer CPF (17%), or S$2,220 combined.",
    faqs: [
      { q: "What is CPF in Singapore?", a: "The Central Provident Fund is Singapore’s mandatory social security savings system. For covered employees, CPF contributions include an employee share and an employer share; the employee share is deducted from wages." },
      { q: "How does this CPF contribution calculator work?", a: "It caps the monthly wage entered at S$8,000 and applies the selected age band’s standard 2026 employee and employer rates separately. It does not calculate every worker’s statutory contribution." },
      { q: "What are the Singapore CPF rates in 2026?", a: "For Singapore Citizens and permanent residents from their third year of PR status earning more than S$750 a month, the employee and employer rates are respectively 20% and 17% at age 55 and below; 18% and 16% above 55 to 60; 12.5% and 12.5% above 60 to 65; 7.5% and 9% above 65 to 70; and 5% and 7.5% above 70." },
      { q: "Does this calculator include bonuses or Additional Wages?", a: "No. It models one monthly wage input as Ordinary Wages and caps it at S$8,000. It does not calculate Additional Wages or the annual Additional Wage ceiling." },
      { q: "Does this calculator support every Citizen or Permanent Resident?", a: "No. It does not ask for citizenship or year of Permanent Resident status and uses standard full rates. Graduated first- and second-year PR rates, lower wage bands, and other special cases are not modeled." },
      { q: "Will this calculator use the 2027 CPF rates?", a: "No. Its rate assumptions are the 2026 rates. CPF Board has announced separate rate increases effective 1 January 2027 for employees above 55 to 65; those 2027 rates are not used here." },
      { q: "Why might this estimate differ from a CPF contribution?", a: "CPF Board applies wage-band rules and payroll rounding, including rounding total contributions to the nearest dollar and dropping cents from the employee share. This simplified calculator applies the selected percentages directly and formats the amounts to two decimal places." }
    ],
    related: ["salary-raise-calculator"]
  },
  {
    slug: "bonus-calculator",
    name: "Bonus Calculator",
    category: "Salary",
    flag: "us",
    short: "Estimate a US bonus after modeled federal withholding and payroll taxes.",
    title: "US Bonus Calculator: After-Tax Bonus Estimate",
    description: "Estimate a US bonus payout after modeled federal withholding, Social Security and Medicare. Enter salary, bonus, and year-to-date wages to see an estimated take-home amount.",
    keywords: ["US bonus calculator", "bonus after tax calculator", "bonus payout calculator", "bonus tax withholding calculator", "bonus paycheck calculator", "bonus take-home pay calculator"],
    intro: "Estimate a US bonus from annual salary and a percentage, or enter a custom gross amount. The calculator models 2026 federal supplemental wage withholding, Social Security and Medicare, plus an optional state/local percentage you enter. It runs in your browser and provides an estimate, not your final tax bill.",
    steps: ["Choose salary percentage or custom amount to calculate gross bonus.", "Enter regular wages and prior supplemental wages from this employer.", "Optionally enter your own state/local withholding percentage.", "Review the estimated withholding breakdown and take-home bonus."],
    formula: "Gross bonus = annual salary × bonus percentage ÷ 100. Estimated take-home = gross bonus − modeled federal and payroll withholding − optional state/local withholding.",
    example: "A $60,000 annual salary with a 10% bonus produces $60,000 × 10% = $6,000 gross bonus before estimated withholding.",
    faqs: [
      { q: "How do I calculate my bonus?", a: "Multiply annual salary by the bonus percentage and divide by 100. For example, $60,000 × 10% = $6,000 gross. You can also enter a custom gross amount." },
      { q: "How much will my bonus be taxed?", a: "There is no single final tax rate for everyone. This 2026 estimate models federal withholding, Social Security, Medicare, optional Additional Medicare and any state/local rate you enter. Withholding is not your final tax liability." },
      { q: "What is the federal bonus tax withholding rate?", a: "For 2026, the optional federal percentage method generally withholds 22% on eligible supplemental wages up to $1 million paid by the employer during the year, and 37% on the excess. Other permitted methods may apply." },
      { q: "How do I calculate my bonus payout?", a: "Calculate the gross bonus from salary and percentage, or enter its amount. Subtract the estimated federal and payroll withholding, plus any optional state/local withholding, to estimate the payout." },
      { q: "How much of my bonus will I take home?", a: "It depends on the bonus amount, year-to-date wages, prior supplemental wages, employer withholding method and state/local withholding. With the default $6,000 bonus and no prior wages or state/local withholding, this model estimates $4,221." },
      { q: "Is a bonus subject to Social Security and Medicare taxes?", a: "Generally, yes. For 2026, employee Social Security withholding is 6.2% up to the $184,500 wage base, and Medicare is 1.45% with no wage cap. Additional Medicare withholding may apply above the employer's $200,000 threshold." },
      { q: "What is a payroll bonus calculator?", a: "It estimates a bonus payout after modeled payroll withholding. This calculator separates federal income tax withholding, Social Security, Medicare and optional state/local withholding." },
      { q: "Is bonus withholding the same as final income tax?", a: "No. Withholding is a prepayment collected through payroll. Final federal tax is calculated on your tax return using your full income, filing status, deductions and credits." },
      { q: "How do I calculate annual bonus percentage?", a: "Divide the gross bonus by annual salary and multiply by 100. For example, a $6,000 bonus on a $60,000 salary is $6,000 ÷ $60,000 × 100 = 10%." },
      { q: "Why does my bonus paycheck look smaller than expected?", a: "A bonus may have federal withholding plus Social Security, Medicare and state/local deductions. Payroll withholding methods and year-to-date wage thresholds can change the amount; withholding does not necessarily equal your final tax." }
    ],
    related: ["salary-raise-calculator", "hourly-to-salary-calculator"]
  },
  {
    slug: "salary-raise-calculator",
    name: "Salary Raise Calculator",
    category: "Planning",
    flag: "global",
    short: "Compare modeled gross and take-home pay before and after a raise.",
    title: "Salary Raise Calculator: Compare Take-Home Pay",
    description: "Compare modeled gross and take-home pay before and after a raise for a supported country. Enter annual salary and raise percentage; results use built-in country assumptions.",
    keywords: ["salary raise calculator", "pay rise calculator", "raise after tax calculator", "salary increase calculator", "hike calculator"],
    intro: "Choose a supported country, enter annual salary and a raise percentage, and compare the model’s current and new gross salary with estimated net pay. The calculator uses built-in country settings and does not accept a complete personal tax or payroll profile.",
    steps: ["Choose your country.", "Enter your current annual salary.", "Enter the raise as a percentage.", "Compare net pay before and after the raise."],
    formula: "New salary = current × (1 + raise%). Net gain = net(new) − net(current).",
    example: "With the default UK selection, £50,000 annual salary and 10% raise, the current model changes gross salary to £55,000 and shows net pay moving from £39,520 to £42,457: a modeled £2,938 annual increase, or £245 per month.",
    faqs: [
      { q: "How does the calculator estimate a raise?", a: "It applies your raise percentage to current annual salary, runs both gross amounts through the selected country’s built-in calculation and compares the modeled net results." },
      { q: "Can I set my own tax status or deductions?", a: "No. The country model uses its built-in defaults and does not represent every filing status, province, deduction, benefit or payroll circumstance." },
      { q: "Are Singapore and Ireland results exact payroll estimates?", a: "No. The raise tool inherits those country calculators’ stated limits, including the Singapore CPF and relief assumptions and Ireland’s simplified annual PRSI assumption. Review the linked country page for details." },
      { q: "Does the calculator include monthly results?", a: "Yes. It shows the modeled annual net difference and the equivalent monthly amount by dividing that difference by 12." }
    ],
    related: ["hourly-to-salary-calculator"]
  },
  {
    slug: "hourly-to-salary-calculator",
    name: "Hourly to Salary Calculator",
    category: "Salary",
    flag: "global",
    short: "Convert hourly pay and annual salary using your work schedule.",
    title: "Hourly to Salary Calculator: Convert Gross Pay",
    description: "Convert hourly pay to annual, monthly, weekly and daily gross amounts, or estimate an hourly rate from annual salary, hours per week and paid weeks. Before tax.",
    keywords: ["hourly to salary calculator", "hourly to annual salary", "salary to hourly calculator", "hourly wage calculator", "annual salary to hourly"],
    intro: "Convert in either direction: hourly rate to annual gross pay, or annual gross salary to an hourly estimate. Enter hours per week and paid weeks per year; the page also shows monthly, weekly and five-day-convention daily equivalents. Results are before tax.",
    steps: ["Pick hourly to salary or salary to hourly.", "Enter the rate or the annual amount.", "Set hours per week and paid weeks per year.", "Read all conversions at once."],
    formula: "Hourly-to-annual = hourly rate × hours per week × paid weeks. Salary-to-hourly = annual salary ÷ (hours per week × paid weeks). Monthly = annual ÷ 12; weekly = annual ÷ paid weeks; daily = annual ÷ (paid weeks × 5). All values are gross schedule-based equivalents.",
    example: "At $25 per hour, 40 hours per week and 52 paid weeks, the model shows $52,000 annual, about $4,333 monthly, $1,000 weekly and $200 per five-day-convention workday, all before tax.",
    faqs: [
      { q: "How does hourly-to-salary conversion work?", a: "The calculator multiplies hourly rate by entered hours per week and paid weeks per year." },
      { q: "How does salary-to-hourly conversion work?", a: "It divides annual salary by entered hours per week times paid weeks per year. Hours and weeks must be greater than zero for a meaningful hourly result." },
      { q: "What does the daily estimate mean?", a: "It divides annual gross pay by paid weeks per year and five days per week. It is a convention for comparison, not a statement of your actual shift length." },
      { q: "Does this include overtime, bonuses, commissions or unpaid leave?", a: "No. Enter a schedule that reflects the paid hours and weeks you want to compare; those additional pay and absence details are not modeled." },
      { q: "Are the results after tax?", a: "No. All outputs are gross, before-tax conversions. Use a country salary calculator separately for a modeled take-home estimate." }
    ],
    related: ["salary-raise-calculator"]
  },
  // <<NEW_TOOL_META>> (do not remove — scripts/new-tool.mjs inserts new tools above this line)
];

export function getTool(slug: string): ToolDef | undefined {
  return tools.find((t) => t.slug === slug);
}
