import { type TaxResult } from "./tax/types";
import {
  indiaTax, usTax, ukTax, canadaTax, australiaTax, singaporeTax, uaeTax, irelandTax,
  IN_NEW, IN_OLD, US_BRACKETS, CA_FED, CA_ON, CA_AB, AU, AU_SUPER_RATE, AU_SUPER_MAX_BASE_2026_27, australiaSuper, SG,
  type UsStatus, type CaProvince, type SgAge
} from "./tax/countries";
import type { Bracket } from "./tax/types";

export type CountryCode = "in" | "us" | "uk" | "ca" | "au" | "sg" | "ae" | "ie";

export type Options = {
  regime?: "new" | "old";
  status?: UsStatus;
  province?: CaProvince;
  age?: SgAge;
  stateRate?: number;
  pensionPercent?: number;
  cpf?: boolean;
  marriedIe?: boolean;
};

export type Faq = { q: string; a: string };

export type Country = {
  code: CountryCode;
  slug: string;           // url slug under /salary-calculator/
  name: string;
  demonym: string;
  currency: string;
  symbol: string;
  locale: string;
  region: string;
  taxYear: string;
  defaultSalary: number;
  salarySteps: number[];  // used for programmatic salary pages
  title: string;
  h1: string;
  description: string;
  keywords: string[];
  intro: string[];
  howItWorks: string[];
  faqs: Faq[];
  taxTableTitle: string;
  taxTable: { range: string; rate: string }[];
  deductionsExplained: { name: string; text: string }[];
};

const fmtNum = (n: number, locale: string) => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(n);

function rowsFromBrackets(b: Bracket[], locale: string, symbol: string, offset = 0): { range: string; rate: string }[] {
  const rows: { range: string; rate: string }[] = [];
  let prev = offset;
  for (const br of b) {
    const rate = `${parseFloat((br.rate * 100).toFixed(2))}%`;
    if (br.upTo === Infinity) rows.push({ range: `Over ${symbol}${fmtNum(prev, locale)}`, rate });
    else rows.push({ range: `${symbol}${fmtNum(prev === 0 ? 0 : prev + 1, locale)} – ${symbol}${fmtNum(br.upTo, locale)}`, rate });
    prev = br.upTo;
  }
  return rows;
}

export const countries: Country[] = [
  {
    code: "in", slug: "india", name: "India", demonym: "Indian", currency: "INR", symbol: "₹", locale: "en-IN", region: "Asia",
    taxYear: "Tax Year 2026-27", defaultSalary: 1200000,
    salarySteps: [300000, 500000, 600000, 800000, 1000000, 1200000, 1500000, 1800000, 2000000, 2500000, 3000000, 5000000],
    title: "India Salary Calculator: CTC to In-Hand Pay",
    h1: "India Salary Calculator: Estimate CTC to In-Hand Pay",
    description: "Estimate Indian take-home salary from a salary or CTC input. Review modeled income tax, assumed EPF, supported deductions and Tax Year 2026-27 limits.",
    keywords: ["india salary calculator", "in hand salary calculator", "ctc to in hand salary", "salary after tax india", "income tax calculator 2026-27", "new tax regime calculator", "take home salary calculator india"],
    intro: [
      "Enter annual salary or CTC and choose a pay period and tax regime. The model uses Tax Year 2026-27 income-tax assumptions and estimates employee EPF from an assumed basic-pay share; it does not break a real CTC package into its employer-specific components.",
      "The new regime model applies its standard deduction and rebate assumptions. The old-regime model includes the standard deduction and modeled EPF within its Section 80C limit, but this page has no fields for HRA, home-loan interest or other custom deductions."
    ],
    howItWorks: [
      "Enter salary or CTC and select yearly, monthly, weekly, daily or hourly input; the calculator annualizes non-yearly amounts using its displayed period convention.",
      "Choose the new or old regime. The calculation applies the standard deduction and modeled rebate or supported old-regime deductions.",
      "Add surcharge for high incomes and 4% health and education cess.",
      "The model subtracts employee EPF using its assumed basic-pay percentage, then shows annual and equivalent-period take-home estimates."
    ],
    faqs: [
      { q: "What does this India salary calculator use as salary?", a: "Enter salary or CTC and choose its pay period. The model does not collect a CTC breakup, so employer-specific allowances, benefits and components are not reconstructed." },
      { q: "What EPF assumption does the estimate use?", a: "It assumes basic pay is 40% of the entered salary or CTC and models employee EPF at 12% of that assumed basic amount. Actual EPF wages, membership and contribution arrangements can differ; no basic-pay or EPF-ceiling input is provided." },
      { q: "Can I enter HRA or other old-regime deductions?", a: "No. The page lets you select a regime but does not accept HRA, home-loan interest or custom deductions. Its old-regime calculation only uses the deductions already represented by the model, including modeled EPF within its Section 80C cap." },
      { q: "Does this estimate include state professional tax?", a: "No. State professional tax is not included, and the amount depends on the applicable state rules." },
      { q: "Which tax year does this page use?", a: "The page is labeled Tax Year 2026-27, the tax-year terminology used from 1 April 2026. The result remains a simplified estimate and assumes eligibility for modeled reliefs where applicable." }
    ],
    taxTableTitle: "New regime slabs (Tax Year 2026-27)",
    taxTable: rowsFromBrackets(IN_NEW, "en-IN", "₹"),
    deductionsExplained: [
      { name: "Income tax", text: "Calculated on taxable income after the standard deduction using progressive slabs, reduced by the Section 87A rebate." },
      { name: "Cess", text: "A 4% health and education cess is added on the income tax payable." },
      { name: "EPF", text: "The model assumes basic pay is 40% of entered salary or CTC and estimates employee EPF at 12% of that amount. It does not determine actual EPF wages or eligibility." }
    ]
  },
  {
    code: "us", slug: "united-states", name: "United States", demonym: "American", currency: "USD", symbol: "$", locale: "en-US", region: "North America",
    taxYear: "2026 tax year", defaultSalary: 75000,
    salarySteps: [30000, 40000, 50000, 60000, 75000, 80000, 90000, 100000, 120000, 150000, 200000, 250000],
    title: "US Salary Calculator: Take-Home Pay After Tax",
    h1: "US Salary Calculator: Take-Home Pay After Tax",
    description: "Estimate US take-home pay from salary and supported tax assumptions. Review modeled federal, state and payroll deductions before comparing estimated net pay.",
    keywords: ["salary after tax calculator", "take home pay calculator usa", "paycheck calculator 2026", "federal income tax calculator", "net pay calculator", "fica tax calculator"],
    intro: [
      "Enter salary and its pay period, then choose a filing status. The 2026 model estimates federal income tax after the standard deduction, employee Social Security and Medicare, an optional 401(k) percentage, and an optional flat state-rate estimate.",
      "The state input is one rate applied as an estimate; it does not reproduce state or local tax brackets. The calculator also does not account for personal credits, itemized deductions, or every 2026 deduction that may apply to an individual."
    ],
    howItWorks: [
      "Subtract pre-tax 401(k) contributions and the 2026 standard deduction ($16,100 single, $32,200 married filing jointly, $24,150 head of household) from your gross pay.",
      "Apply the seven federal brackets from 10% to 37% to the remaining taxable income.",
      "Add FICA: 6.2% Social Security up to the wage base plus 1.45% Medicare.",
      "Add your state estimate, then subtract all of it from gross pay to find annual, monthly, bi-weekly and hourly take-home pay."
    ],
    faqs: [
      { q: "How much is $75,000 a year after taxes in the US?", a: "With the default single filing status, no state rate and no 401(k), this model estimates about $61,593 a year, or $5,133 per month, after modeled federal income tax and FICA. Actual pay can differ with credits, benefits and other deductions." },
      { q: "What is the Social Security wage base for 2026?", a: "$184,500. Earnings above this amount are not subject to the 6.2% Social Security tax, although Medicare still applies." },
      { q: "Does this include state income tax?", a: "Only when you enter a flat state-rate percentage. It is not a state-specific bracket calculation and does not include local taxes." },
      { q: "Is this the same as my actual paycheck?", a: "No. The estimate does not use your W-4 details, benefit premiums, local taxes, itemized deductions or every eligible 2026 deduction and credit." }
    ],
    taxTableTitle: "2026 federal brackets — single filer",
    taxTable: rowsFromBrackets(US_BRACKETS.single, "en-US", "$"),
    deductionsExplained: [
      { name: "Federal income tax", text: "Progressive tax from 10% to 37% applied after the standard deduction." },
      { name: "Social Security", text: "6.2% of wages up to $184,500, matched by your employer." },
      { name: "Medicare", text: "1.45% of all wages plus a 0.9% additional Medicare tax above $200,000 (single)." }
    ]
  },
  {
    code: "uk", slug: "united-kingdom", name: "United Kingdom", demonym: "British", currency: "GBP", symbol: "£", locale: "en-GB", region: "Europe",
    taxYear: "2026/27 tax year", defaultSalary: 50000,
    salarySteps: [25000, 30000, 35000, 40000, 45000, 50000, 60000, 70000, 80000, 100000, 125000, 150000],
    title: "UK Salary Calculator: Take-Home Pay 2026/27",
    h1: "UK Salary Calculator: Take-Home Pay 2026/27",
    description: "Estimate UK take-home salary using the calculator's supported tax and National Insurance assumptions. Review the tax year and regional limitations.",
    keywords: ["uk take home pay calculator", "salary after tax uk", "uk income tax calculator 2026/27", "national insurance calculator", "net salary calculator uk", "paye calculator"],
    intro: [
      "Enter gross salary and its pay period for a 2026/27 estimate. The calculator models income tax and employee Class 1 National Insurance for England, Wales and Northern Ireland, with an optional workplace-pension percentage.",
      "The model uses the standard £12,570 personal allowance and does not cover Scotland's income-tax bands, student-loan deductions, benefits in kind or every pension arrangement."
    ],
    howItWorks: [
      "Deduct pension contributions and your personal allowance (reduced by £1 for every £2 earned above £100,000).",
      "Apply 20%, 40% and 45% income tax bands to the remaining taxable income.",
      "Work out National Insurance on gross earnings: 8% on the main band and 2% above £50,270.",
      "Subtract tax, NI and pension from gross salary to get net annual, monthly, weekly and daily pay."
    ],
    faqs: [
      { q: "How much is £50,000 after tax in the UK?", a: "With the default 2026/27 assumptions and no pension percentage entered, the model estimates £39,520 a year, or about £3,293 a month. The estimate covers England, Wales and Northern Ireland." },
      { q: "Why is the effective tax rate high between £100,000 and £125,140?", a: "The personal allowance is withdrawn at £1 for every £2 above £100,000. That creates an effective marginal income tax rate of 60% in this range." },
      { q: "Does this include Scottish tax rates?", a: "No. Scotland sets its own income tax bands, so results here apply to England, Wales and Northern Ireland." },
      { q: "Are student loan repayments included?", a: "No. Student-loan deductions depend on your plan and are not included in this estimate." },
      { q: "How does the pension input work?", a: "You can enter a workplace-pension percentage. The model subtracts that percentage for its estimate; it does not represent every pension scheme's tax or payroll treatment." }
    ],
    taxTableTitle: "2026/27 income tax bands (rest of UK)",
    taxTable: [
      { range: "Up to £12,570 (Personal Allowance)", rate: "0%" },
      { range: "£12,571 – £50,270", rate: "20%" },
      { range: "£50,271 – £125,140", rate: "40%" },
      { range: "Over £125,140", rate: "45%" }
    ],
    deductionsExplained: [
      { name: "Income tax", text: "Charged at 20%, 40% or 45% on income above your personal allowance." },
      { name: "National Insurance", text: "Class 1 employee contributions of 8% and 2% that build your State Pension record." },
      { name: "Pension", text: "A percentage of salary paid into a workplace pension that reduces taxable pay." }
    ]
  },
  {
    code: "ca", slug: "canada", name: "Canada", demonym: "Canadian", currency: "CAD", symbol: "$", locale: "en-CA", region: "North America",
    taxYear: "2026 tax year", defaultSalary: 80000,
    salarySteps: [40000, 50000, 60000, 70000, 80000, 90000, 100000, 120000, 150000, 200000],
    title: "Canada Salary Calculator: Take-Home Pay by Province",
    h1: "Canada Salary Calculator: Take-Home Pay by Province",
    description: "Estimate Canadian take-home salary using supported provincial tax and payroll assumptions. Check the included provinces and calculation limitations.",
    keywords: ["canada salary calculator", "salary after tax canada", "take home pay calculator canada", "ontario tax calculator 2026", "alberta tax calculator", "cpp ei calculator"],
    intro: [
      "Enter gross salary and its pay period, then select Ontario or Alberta. The 2026 estimate models federal and selected provincial income tax, CPP and CPP2 contributions, and Employment Insurance premiums.",
      "The calculator does not include Quebec or other provinces and territories. It uses a simplified set of personal credits and does not accept RRSP contributions or other individual deductions."
    ],
    howItWorks: [
      "Deduct enhanced CPP and CPP2 contributions from income, then apply federal brackets from 14% to 33%.",
      "Subtract non-refundable credits: basic personal amount, Canada employment amount, base CPP and EI.",
      "Add provincial income tax with its own brackets and credits (plus Ontario surtax and Health Premium).",
      "Subtract CPP (5.95% up to $74,600 plus 4% CPP2 up to $85,000) and EI (1.63% up to $68,900) to reach net pay."
    ],
    faqs: [
      { q: "How much is $80,000 after tax in Ontario?", a: "With Ontario selected, the default model estimates about $60,303 a year, or $5,025 a month, after modeled federal and Ontario tax, CPP and EI. Other credits and deductions can change an actual result." },
      { q: "What are the 2026 CPP and EI limits?", a: "CPP is 5.95% on earnings between $3,500 and $74,600, with CPP2 of 4% up to $85,000. EI is 1.63% up to $68,900, a maximum premium of $1,123.07." },
      { q: "Is Quebec included?", a: "Not yet. Quebec has its own income tax system, QPP and a lower EI rate, so use a Quebec-specific tool." },
      { q: "Does the calculator include RRSP deductions?", a: "No. There is no RRSP input; qualifying RRSP contributions can change taxable income and tax payable." },
      { q: "Which provinces are supported?", a: "Ontario and Alberta only. The calculator does not model Quebec or the other provinces and territories, each of which can have different tax and payroll rules." }
    ],
    taxTableTitle: "2026 federal tax brackets",
    taxTable: rowsFromBrackets(CA_FED, "en-CA", "$"),
    deductionsExplained: [
      { name: "Federal & provincial tax", text: "Progressive income tax levied by both levels of government." },
      { name: "CPP / CPP2", text: "Mandatory pension contributions that build your retirement benefit." },
      { name: "EI", text: "Employment Insurance premiums that fund unemployment and parental benefits." }
    ]
  },
  {
    code: "au", slug: "australia", name: "Australia", demonym: "Australian", currency: "AUD", symbol: "A$", locale: "en-AU", region: "Oceania",
    taxYear: "2026-27 financial year", defaultSalary: 100000,
    salarySteps: [50000, 60000, 70000, 80000, 90000, 100000, 120000, 150000, 180000, 200000],
    title: "Australia Salary Calculator: Take-Home Pay & Tax",
    h1: "Australia Salary Calculator: Take-Home Pay and Tax",
    description: "Estimate Australian take-home salary using modeled income tax and Medicare assumptions. Review the applicable financial year and what is excluded.",
    keywords: ["Australia take home pay calculator", "paycheck calculator Australia", "salary and super calculator", "salary paycheck calculator", "my take home salary", "estimate take home pay", "take home income calculator", "take home salary", "wage calculator", "fortnightly pay calculator"],
    intro: [
      "Estimate your take-home pay after Australian resident income tax and the Medicare levy for the 2026-27 financial year. Enter annual gross salary, then view your estimated net salary weekly, fortnightly, monthly or annually.",
      "This wage calculator shows income tax and Medicare levy separately. Employer super is estimated separately and is not deducted from take-home pay."
    ],
    howItWorks: [
      "Apply the 2026-27 Australian resident income tax rates to taxable income.",
      "Apply the Low Income Tax Offset (LITO) where eligible.",
      "Estimate the Medicare levy separately using the latest ATO-published 2025-26 single-resident thresholds; 2026-27 thresholds are not yet listed by the ATO.",
      "Subtract modeled income tax and Medicare levy from annual gross salary. Employer super is not a deduction."
    ],
    faqs: [
      { q: "How much tax do I pay on A$100,000 in Australia?", a: "Using this calculator's 2026-27 resident assumptions, an A$100,000 salary estimates A$20,520 income tax and A$2,000 Medicare levy, leaving A$77,480 a year before any unmodeled obligations." },
      { q: "How do I estimate my take-home pay?", a: "Enter your annual gross salary. The calculator estimates income tax and the Medicare levy separately, then shows net take-home pay for weekly, fortnightly, monthly and annual periods." },
      { q: "Does this salary and super calculator deduct employer super?", a: "No. Employer super is shown separately at 12% of eligible salary up to the 2026-27 maximum contribution base of A$270,830. It is not deducted from take-home pay; actual contributions depend on eligible earnings and your employment arrangement." },
      { q: "Can I use this as a paycheck or wage calculator?", a: "Yes. Select weekly, fortnightly, monthly or annual to view the estimated take-home amount for that pay cycle while keeping annual gross salary as the input." },
      { q: "Does my take-home salary include HELP repayments or the Medicare Levy Surcharge?", a: "No. HELP/HECS repayments, the Medicare Levy Surcharge, private-health-insurance rebates, exemptions and other personal adjustments are not included." },
      { q: "Who are these Australian tax estimates for?", a: "The estimate assumes an Australian tax resident using the resident income tax rates, with the single/no-dependent Medicare levy threshold model. Non-residents, families and people eligible for Medicare exemptions may have different outcomes." }
    ],
    taxTableTitle: "2026-27 resident tax rates",
    taxTable: rowsFromBrackets(AU, "en-AU", "A$"),
    deductionsExplained: [
      { name: "Income tax", text: "Progressive 2026-27 resident rates, reduced by the Low Income Tax Offset where applicable." },
      { name: "Medicare levy", text: "Estimated separately at the applicable rate using a single-resident, no-dependent threshold model; family thresholds and exemptions are not modeled." },
      { name: "Superannuation", text: "A separate illustrative employer contribution at 12% of eligible salary up to the 2026-27 maximum contribution base of A$270,830; not included in take-home pay." }
    ]
  },
  {
    code: "sg", slug: "singapore", name: "Singapore", demonym: "Singaporean", currency: "SGD", symbol: "S$", locale: "en-SG", region: "Asia",
    taxYear: "YA 2026", defaultSalary: 96000,
    salarySteps: [36000, 48000, 60000, 72000, 84000, 96000, 120000, 150000, 200000, 300000],
    title: "Singapore Salary Calculator: Take-Home Pay & CPF",
    h1: "Singapore Salary Calculator: Take-Home Pay and CPF",
    description: "Estimate Singapore take-home salary using modeled income tax and CPF assumptions. Review age, residency, contribution and wage-ceiling limitations.",
    keywords: ["singapore salary calculator", "take home pay singapore", "cpf calculator 2026", "singapore income tax calculator", "net salary singapore", "salary after cpf"],
    intro: [
      "This YA 2026 estimate applies resident progressive income-tax rates, an age-band CPF employee rate when CPF is switched on, and a simplified annual CPF wage cap. Its age and CPF inputs do not represent every residence, age-specific relief or wage-category rule.",
      "Switching CPF off removes modeled employee CPF; it does not select non-resident tax rates or make a complete foreign-worker tax calculation. Employer CPF is not included as a salary deduction or output on this page."
    ],
    howItWorks: [
      "Annualize the selected salary pay period and apply the model's supported tax and CPF assumptions.",
      "When CPF is enabled, the existing model applies its age-band rate up to its annual wage cap; it does not separate monthly Ordinary Wages and Additional Wages.",
      "Apply YA 2026 resident income-tax brackets and the model's fixed relief assumptions.",
      "Subtract modeled employee CPF and income tax to show estimated annual and period-equivalent take-home pay."
    ],
    faqs: [
      { q: "What does the Singapore salary calculator include?", a: "It models YA 2026 resident income tax and, when selected, employee CPF using an age band and a simplified annual wage cap. It does not calculate employer CPF or every worker category." },
      { q: "Does switching CPF off calculate tax for a non-resident?", a: "No. The CPF checkbox only turns the model's employee CPF deduction on or off. The calculator still uses resident tax assumptions and does not model non-resident tax treatment." },
      { q: "Are age-specific CPF and tax relief rules fully modeled?", a: "No. The CPF age band affects the modeled employee rate, but the tax calculation uses a fixed S$1,000 Earned Income Relief and does not vary that relief by age. Other age-related and personal reliefs are not represented." },
      { q: "Does the calculator handle 2025 CPF wage ceilings and bonuses exactly?", a: "No. YA 2026 relates to income earned in 2025, but the existing model applies a simplified annual S$102,000 cap to salary input. It does not separate monthly Ordinary Wages from Additional Wages or represent every CPF wage-ceiling rule that applied during 2025." },
      { q: "What is the default model output for S$96,000?", a: "With the default age band and CPF enabled, the current model displays about S$73,744 annual take-home. This is a description of the model output, not confirmation of an exact CPF or tax result for every worker." }
    ],
    taxTableTitle: "YA 2026 resident tax rates",
    taxTable: rowsFromBrackets(SG, "en-SG", "S$"),
    deductionsExplained: [
      { name: "CPF", text: "Mandatory savings for retirement, housing and healthcare, split between you and your employer." },
      { name: "Income tax", text: "Progressive tax from 0% to 24% on chargeable income after reliefs." }
    ]
  },
  {
    code: "ae", slug: "uae", name: "United Arab Emirates", demonym: "Emirati", currency: "AED", symbol: "AED ", locale: "en-AE", region: "Middle East",
    taxYear: "2026", defaultSalary: 240000,
    salarySteps: [60000, 96000, 120000, 180000, 240000, 300000, 360000, 480000, 600000],
    title: "UAE Salary Calculator: Monthly Take-Home Pay",
    h1: "UAE Salary Calculator: Estimate Your Monthly Take-Home Pay",
    description: "Estimate UAE take-home salary by month, year, week, day, and hour. Review the salary and pension assumptions, then use the separate gratuity calculator for end-of-service estimates.",
    keywords: ["uae salary calculator", "uae take home salary", "uae monthly salary calculator", "dubai salary calculator"],
    intro: [
      "Enter gross salary in AED and choose whether the amount is yearly, monthly, weekly, daily or hourly. The calculator converts the input to an annual amount, applies its UAE salary model and shows the modeled take-home amount across supported pay periods.",
      "The UAE Government says the UAE does not levy income tax on individuals. In this calculator, the optional pension percentage is a separate user-entered assumption; the tool does not determine pension eligibility or select a legally applicable rate."
    ],
    howItWorks: [
      "Enter gross salary in AED and select its pay period. The calculator converts monthly input to annual pay using 12 periods, weekly using 52, daily using 260 and hourly using 2,080; yearly input is used directly.",
      "The optional field is labeled ‘Pension % (UAE nationals only)’. Leave it at zero unless you want to model a percentage yourself. The current model applies the entered percentage to annualized gross salary; it does not calculate an official pension contribution from pensionable salary or validate eligibility.",
      "Review the gross pay, any modeled pension amount and net pay. With the optional pension percentage at zero, this model shows gross and net pay as equal because it applies no personal income-tax deduction.",
      "Use the separate UAE Gratuity Calculator for an estimate of end-of-service benefits. This salary page does not calculate gratuity."
    ],
    faqs: [
      { q: "Does the UAE have personal income tax?", a: "The UAE Government states that the UAE does not levy income tax on individuals. This calculator therefore applies no personal income-tax deduction in its UAE model." },
      { q: "How does the calculator convert monthly or hourly salary?", a: "It annualizes monthly input using 12 periods, weekly input using 52, daily input using 260 and hourly input using 2,080. The output also shows yearly, monthly, weekly, daily and hourly estimates using those same period conventions." },
      { q: "Does this calculator include every UAE payroll deduction?", a: "No. It models salary with no personal income-tax deduction and an optional user-entered pension percentage. It does not model every payroll item, employment arrangement or individual circumstance." },
      { q: "How is the pension percentage handled?", a: "The optional field is labeled for UAE nationals. If entered, the current model applies that percentage to annualized gross salary. It does not check eligibility, determine an official rate or calculate pensionable salary under a specific scheme." },
      { q: "What is the difference between gross salary and take-home pay here?", a: "Gross salary is the salary amount before modeled deductions. In this calculator, net pay equals gross when the optional pension percentage is zero; an entered percentage reduces the modeled net amount." },
      { q: "Does this page calculate end-of-service gratuity?", a: "No. Use the separate UAE Gratuity Calculator for an estimate of end-of-service benefits." }
    ],
    taxTableTitle: "UAE personal income tax rates",
    taxTable: [{ range: "All employment income", rate: "0%" }],
    deductionsExplained: [
      { name: "Income tax", text: "There is no personal income tax on salary in the UAE." },
      { name: "Pension", text: "UAE nationals contribute to the pension authority; expats do not." }
    ]
  },
  {
    code: "ie", slug: "ireland", name: "Ireland", demonym: "Irish", currency: "EUR", symbol: "€", locale: "en-IE", region: "Europe",
    taxYear: "2026", defaultSalary: 55000,
    salarySteps: [30000, 40000, 50000, 55000, 60000, 70000, 80000, 100000, 120000, 150000],
    title: "Ireland Salary Calculator: Take-Home Pay 2026",
    h1: "Ireland Salary Calculator: Take-Home Pay 2026",
    description: "Estimate Irish take-home salary using modeled PAYE, USC and PRSI assumptions. Review the applicable tax year and calculator limitations.",
    keywords: ["ireland salary calculator", "take home pay ireland", "paye calculator ireland 2026", "usc calculator", "prsi calculator", "net salary ireland"],
    intro: [
      "Enter salary and its pay period, then choose single or married/civil partner with one income. The 2026 model estimates PAYE income tax, standard USC and PRSI using its existing annual assumptions.",
      "The PRSI estimate applies 4.35% to annual salary; it does not blend the 4.2% rate used earlier in 2026 with the rate effective from 1 October, or apply qualifying weekly PRSI credits. Treat this as a simplified scenario, not an exact payroll calculation."
    ],
    howItWorks: [
      "Annualize the entered salary pay period and use the selected standard-rate band assumption.",
      "Apply the modeled PAYE tax credits and standard USC bands.",
      "Apply the model's 4.35% annual PRSI assumption, then subtract modeled deductions from gross salary.",
      "Review the result as an estimate; weekly PRSI credits and the mid-year 2026 rate transition are not represented."
    ],
    faqs: [
      { q: "How much is €55,000 after tax in Ireland?", a: "With the default single setting, the current model estimates about €42,225 a year, or €3,519 per month. Its annual PRSI assumption does not represent the exact split of 2026 rates or all employee PRSI credits." },
      { q: "What is the 2026 standard rate band?", a: "€44,000 for a single person and €53,000 for a married couple with one income." },
      { q: "What are the USC rates?", a: "0.5% up to €12,012, 2% up to €28,700, 3% up to €70,044 and 8% above." },
      { q: "Why does this estimate use 4.35% PRSI?", a: "The model applies 4.35% across annual salary. That rate took effect on 1 October 2026, so the model does not represent a full calendar-year blend with the earlier rate." },
      { q: "Does this include the PRSI credit?", a: "No. The model does not apply qualifying PRSI credits for lower weekly earnings, so it is not an exact payroll estimate for every employee." }
    ],
    taxTableTitle: "2026 income tax (single person)",
    taxTable: [
      { range: "Up to €44,000", rate: "20%" },
      { range: "Over €44,000", rate: "40%" }
    ],
    deductionsExplained: [
      { name: "Income tax", text: "20% standard rate and 40% higher rate, reduced by tax credits." },
      { name: "USC", text: "A social charge on gross income with rates from 0.5% to 8%." },
      { name: "PRSI", text: "Social insurance of 4.35% that funds the State Pension and benefits." }
    ]
  }
];

export function shortYear(c: Country): string {
  return c.taxYear.replace(/ \(.*\)/, "").replace(/ (tax|financial) year/, "");
}

export function getCountry(slug: string): Country | undefined {
  return countries.find((c) => c.slug === slug);
}
export function getCountryByCode(code: CountryCode): Country {
  const c = countries.find((x) => x.code === code);
  if (!c) throw new Error(`Unknown country ${code}`);
  return c;
}

export function calculate(code: CountryCode, gross: number, o: Options = {}): TaxResult {
  switch (code) {
    case "in": return indiaTax({ gross, regime: o.regime ?? "new" });
    case "us": return usTax({ gross, status: o.status ?? "single", stateRate: o.stateRate ?? 0, retirementPercent: o.pensionPercent ?? 0 });
    case "uk": return ukTax({ gross, pensionPercent: o.pensionPercent ?? 0 });
    case "ca": return canadaTax({ gross, province: o.province ?? "ON" });
    case "au": return australiaTax({ gross });
    case "sg": return singaporeTax({ gross, age: o.age ?? "55", cpf: o.cpf ?? true });
    case "ae": return uaeTax({ gross, gpssaPercent: o.pensionPercent ?? 0 });
    case "ie": return irelandTax({ gross, status: o.marriedIe ? "married1" : "single" });
  }
}

export function money(n: number, c: Country, digits = 0): string {
  const s = new Intl.NumberFormat(c.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(Math.abs(n));
  return `${n < 0 ? "-" : ""}${c.symbol}${s}`;
}
export function pct(n: number, digits = 1): string {
  return `${(n * 100).toFixed(digits)}%`;
}

export { AU_SUPER_RATE, AU_SUPER_MAX_BASE_2026_27, australiaSuper, CA_ON, CA_AB, IN_OLD };
