import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { countries, getCountry, calculate, money, pct } from "@/lib/countries";
import { siteConfig } from "@/lib/site";
import { CountryCalculator } from "@/components/CountryCalculator";
import { SalaryTable } from "@/components/SalaryTable";
import { RelatedLinks } from "@/components/RelatedLinks";
import { Faq, faqSchema, crumbSchema } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Flag } from "@/components/Flag";
import { taxSourceNotes } from "@/lib/tax-source-notes";

export function generateStaticParams() {
  return countries.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const c = getCountry(country);
  if (!c) return {};
  const url = `${siteConfig.url}/salary-calculator/${c.slug}`;
  const socialTitle = `${c.title} | ${siteConfig.name}`;
  return {
    title: c.title,
    description: c.description,
    keywords: c.keywords,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: socialTitle, description: c.description, siteName: siteConfig.name },
    twitter: { card: "summary", title: socialTitle, description: c.description }
  };
}

export default async function CountryPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const c = getCountry(country);
  if (!c) notFound();
  const url = `${siteConfig.url}/salary-calculator/${c.slug}`;
  const isUae = c.code === "ae";
  const isAustralia = c.code === "au";
  const sample = calculate(c.code, c.defaultSalary);
  const sourceNote = taxSourceNotes[c.code];
  const app = {
    "@context": "https://schema.org", "@type": "WebApplication", name: c.h1, url,
    applicationCategory: "FinanceApplication", operatingSystem: "Any", inLanguage: "en",
    offers: { "@type": "Offer", price: "0", priceCurrency: c.currency },
    description: c.description, areaServed: c.name
  };
  return (
    <main className="page">
      <JsonLd data={[app, faqSchema(c.faqs), crumbSchema([{ name: "Home", url: siteConfig.url }, { name: "Salary calculators", url: `${siteConfig.url}/#countries` }, { name: c.name, url }])]} />
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/#countries">Salary calculators</Link> / <span>{c.name}</span></nav>
        <h1 className="page-title title-flag"><Flag code={c.code} size={36} /> {c.h1}</h1>
        <p className="page-lede">{c.taxYear} · Free, instant and private. Nothing you type leaves your browser.</p>
        <CountryCalculator code={c.code} />

        {isUae ? (
          <>
            <section className="content-block">
              <h2>How this UAE Salary Calculator works</h2>
              {c.intro.map((p) => <p key={p}>{p}</p>)}
              <p>This is a salary estimate, not a complete UAE payroll calculation. It does not account for every employer payroll item or personal circumstance.</p>
            </section>
            <section className="content-block">
              <h2>Monthly, yearly and equivalent salary breakdown</h2>
              <p>Enter salary for its pay period and the calculator converts it to an annual amount: monthly × 12, weekly × 52, daily × 260 or hourly × 2,080. It shows modeled yearly, monthly, weekly, daily and hourly pay. These are calculator period conventions, so actual payroll schedules or paid working days may differ.</p>
            </section>
            <section className="content-block">
              <h2>Gross salary and modeled take-home pay</h2>
              <p>Gross salary is the amount entered before deductions modeled here. Since the UAE model applies no personal income-tax deduction, gross and take-home pay are equal when the optional pension percentage is zero. If you enter a pension percentage, the model subtracts that user-entered percentage from annualized gross salary.</p>
            </section>
          </>
        ) : isAustralia ? (
          <>
            <section className="content-block">
              <h2>Calculate Your Salary After Tax in Australia</h2>
              {c.intro.map((p) => <p key={p}>{p}</p>)}
              <p>Use this take-home income calculator to estimate your net pay from annual gross salary. Results update as you change the salary or pay frequency.</p>
            </section>
            <section className="content-block">
              <h2>Weekly, Fortnightly and Monthly Take-Home Pay</h2>
              <p>Compare estimated take-home salary by pay cycle. The weekly estimate divides annual net pay by 52, fortnightly by 26 and monthly by 12; these are even-period estimates and may differ from actual payroll rounding or pay dates.</p>
            </section>
            <section className="content-block">
              <h2>Salary and Superannuation Calculator</h2>
              <p>Employer super is shown separately at 12% of eligible salary up to the 2026-27 maximum contribution base of A$270,830. It is not taken out of net pay. Actual super guarantee can depend on eligible earnings and your employment arrangement.</p>
            </section>
          </>
        ) : (
          <article className="content-block">
            {c.intro.map((p) => <p key={p}>{p}</p>)}
            {c.code === "in" ? <>
              <h2>India salary input and in-hand pay assumptions</h2>
              <p>The salary field accepts a salary or CTC figure and a pay period. It annualizes the amount, then estimates income tax and employee EPF. The model assumes basic pay is 40% of the entered amount and applies 12% employee EPF to that assumed basic amount. It does not ask for a CTC breakup, actual basic pay, employer EPF, gratuity, insurance or state professional tax.</p>
              <h2>Tax Year 2026-27 and supported deductions</h2>
              <p>The page uses Tax Year 2026-27 terminology. The regime selector changes the modeled tax rules, but no fields are provided for HRA, home-loan interest or other custom deductions. The model does not determine residence eligibility for every rebate or reconstruct employer-specific salary components. Compare regimes with the <Link href="/tools/india-new-vs-old-tax-regime-calculator">India New vs Old Tax Regime Calculator</Link> and confirm tax treatment with the Income Tax Department.</p>
              <ul className="steps source-links"><li><a href="https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/income-tax-calculator-um" target="_blank" rel="noopener noreferrer">Income Tax Department: Tax Year 2026-27 calculator guidance</a></li><li><a href="https://www.epfindia.gov.in/site_en/FAQ.php" target="_blank" rel="noopener noreferrer">EPFO: provident fund FAQs</a></li></ul>
            </> : c.code === "us" ? <>
              <h2>US salary input and take-home pay</h2>
              <p>Enter gross salary with a yearly, monthly, weekly, daily or hourly pay period. Select single, married filing jointly or head of household; optionally enter a 401(k) percentage and a flat state tax estimate. The calculation models 2026 federal income tax and employee FICA. The state field is not a state tax calculator, and local taxes are not included.</p>
              <h2>Federal and payroll deductions included</h2>
              <p>The estimate applies the selected filing-status standard deduction and federal brackets, Social Security up to the 2026 wage base, Medicare and the modeled Additional Medicare threshold. It does not take W-4 details, itemized deductions, personal credits, health benefits or every 2026 tax deduction into account. Use the <Link href="/tools/bonus-calculator">US Bonus Calculator</Link> for a separate bonus-withholding estimate.</p>
              <ul className="steps source-links"><li><a href="https://www.irs.gov/newsroom/working-families-tax-cuts-individuals-and-workers" target="_blank" rel="noopener noreferrer">IRS: 2026 standard deduction and income-tax adjustments</a></li><li><a href="https://www.irs.gov/publications/p15" target="_blank" rel="noopener noreferrer">IRS Publication 15: 2026 payroll-tax assumptions</a></li><li><a href="https://www.ssa.gov/OACT/COLA/cbb.html" target="_blank" rel="noopener noreferrer">SSA: 2026 Social Security wage base</a></li></ul>
            </> : c.code === "uk" ? <>
              <h2>UK salary input and take-home pay</h2>
              <p>Enter gross salary and its pay period. The model annualizes the input and estimates income tax, employee Class 1 National Insurance and an optional workplace-pension percentage for the 2026/27 tax year.</p>
              <h2>Regional and deduction limits</h2>
              <p>Income-tax assumptions apply to England, Wales and Northern Ireland; Scotland has different income-tax bands. Student loans, benefits in kind and detailed pension payroll treatment are not included. Check current rates and your tax code with HMRC.</p>
              <ul className="steps source-links"><li><a href="https://www.gov.uk/income-tax-rates" target="_blank" rel="noopener noreferrer">GOV.UK: 2026/27 income-tax rates and allowances</a></li><li><a href="https://www.gov.uk/government/publications/rates-and-allowances-national-insurance-contributions/rates-and-allowances-national-insurance-contributions" target="_blank" rel="noopener noreferrer">GOV.UK: National Insurance rates and thresholds</a></li></ul>
            </> : c.code === "ca" ? <>
              <h2>Canadian salary input and provincial selection</h2>
              <p>Enter gross salary and its pay period, then select Ontario or Alberta. The 2026 model estimates federal and selected provincial income tax, CPP and CPP2 contributions, and EI premiums. The displayed result is estimated net pay after those modeled deductions.</p>
              <h2>Included provinces and calculation limits</h2>
              <p>Quebec and all other provinces and territories are outside this calculator. RRSP contributions and other personal deductions or credits are not entered, and the tax calculation uses simplified credit assumptions. Confirm the province and details that apply to your situation with CRA and the relevant provincial authority.</p>
              <ul className="steps source-links"><li><a href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html" target="_blank" rel="noopener noreferrer">CRA: 2026 federal and provincial tax brackets</a></li><li><a href="https://www.canada.ca/en/services/benefits/publicpensions/cpp/contributions.html" target="_blank" rel="noopener noreferrer">Government of Canada: 2026 CPP contributions</a></li><li><a href="https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers/premium-reduction-program/2026-maximum-insurable-earnings.html" target="_blank" rel="noopener noreferrer">Government of Canada: 2026 EI limits</a></li></ul>
            </> : c.code === "sg" ? <>
              <h2>Singapore salary input and YA 2026 assumptions</h2>
              <p>Enter salary and its pay period, choose an age band, and switch the modeled employee CPF deduction on or off. The income-tax model uses YA 2026 resident rates. The CPF checkbox changes only the CPF deduction; it does not select non-resident tax rules, and employer CPF is not shown as part of take-home pay.</p>
              <h2>CPF and relief limitations</h2>
              <p>YA 2026 relates to income earned in 2025. The existing model applies an annual S$102,000 CPF wage cap to annualized salary; this simplified cap may not reflect all CPF wage-ceiling rules that applied during 2025. It also uses a fixed S$1,000 Earned Income Relief. The model does not separate monthly Ordinary Wages and Additional Wages, vary Earned Income Relief by age, or model all residency and contribution categories. The displayed output is a simplified scenario, not an exact CPF or tax calculation for every worker.</p>
              <ul className="steps source-links"><li><a href="https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-residency-and-tax-rates/individual-income-tax-rates" target="_blank" rel="noopener noreferrer">IRAS: resident income-tax rates and YA 2026 calculator</a></li><li><a href="https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-reliefs-rebates-and-deductions/tax-reliefs/earned-income-relief" target="_blank" rel="noopener noreferrer">IRAS: age-based Earned Income Relief</a></li><li><a href="https://www.cpf.gov.sg/service/article/what-is-the-ordinary-wage-ow-ceiling" target="_blank" rel="noopener noreferrer">CPF Board: Ordinary Wage ceiling</a></li></ul>
            </> : c.code === "ie" ? <>
              <h2>Ireland salary input and modeled deductions</h2>
              <p>Enter gross salary and its pay period, then choose single or married/civil partner with one income. The 2026 model estimates PAYE income tax, standard USC and PRSI using the selected rate-band assumption and modeled tax credits.</p>
              <h2>PRSI and payroll limitations</h2>
              <p>The model applies 4.35% PRSI to annual salary. It does not blend the 4.2% rate used earlier in 2026 with the rate effective from 1 October, or apply qualifying weekly PRSI credits. It also does not represent every relief, pension contribution or individual payroll case, so the output is not an exact 2026 payslip calculation.</p>
              <ul className="steps source-links"><li><a href="https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/tax-relief-charts/index.aspx?year=2026" target="_blank" rel="noopener noreferrer">Revenue: 2026 tax bands and credits</a></li><li><a href="https://www.revenue.ie/en/jobs-and-pensions/usc/standard-rates-thresholds.aspx" target="_blank" rel="noopener noreferrer">Revenue: 2026 USC bands</a></li><li><a href="https://www.gov.ie/en/department-of-social-protection/publications/prsi-contribution-rates-and-user-guide/" target="_blank" rel="noopener noreferrer">Department of Social Protection: PRSI contribution rates</a></li></ul>
            </> : null}
          </article>
        )}

        <section className="content-block">
          <h2>{isUae ? "Worked UAE salary example" : c.code === "in" ? "India take-home pay example" : c.code === "us" ? "US take-home pay example" : c.code === "uk" ? "UK take-home pay example" : c.code === "ca" ? "Canada take-home pay example" : c.code === "au" ? "Australia take-home pay example" : c.code === "sg" ? "Singapore salary model example" : "Ireland salary model example"}</h2>
          <p>Using the sample gross salary of {money(c.defaultSalary, c)} and the calculator’s current assumptions, the estimated result is <strong>{money(sample.net, c)}</strong> per year, or {money(sample.net / 12, c)} per month, after the modeled deductions. The effective rate shown is {pct(sample.effectiveRate)}. {c.code === "sg" ? "This records the output of the existing YA 2026 model; it does not confirm that every CPF ceiling or age-specific relief applies." : c.code === "ie" ? "This records the model output and is not an exact 2026 payroll figure because of the simplified annual PRSI assumption." : "This is an illustration produced from the current country data, not a quote or a prediction of your payslip."}</p>
        </section>

        <section className="content-block">
          <h2>{isUae ? "How to use the UAE salary calculator" : isAustralia ? "How Australian income tax is calculated" : c.code === "in" ? "How the India salary estimate is calculated" : c.code === "us" ? "How US take-home pay is calculated" : c.code === "uk" ? "How UK take-home pay is calculated" : c.code === "ca" ? "How Canadian take-home pay is calculated" : c.code === "sg" ? "How the Singapore salary model is calculated" : c.code === "ie" ? "How the Ireland salary model is calculated" : `How ${c.name} take-home pay is calculated`}</h2>
          <ol className="steps">{c.howItWorks.map((s) => <li key={s}>{s}</li>)}</ol>
        </section>

        <section className="content-block">
          <h2>{c.taxTableTitle}</h2>
          <div className="table-wrap"><table className="salary-table"><thead><tr><th>Taxable income</th><th>Rate</th></tr></thead><tbody>
            {c.taxTable.map((r) => <tr key={r.range}><td>{r.range}</td><td>{r.rate}</td></tr>)}
          </tbody></table></div>
          <dl className="defs">{c.deductionsExplained.map((d) => <div key={d.name}><dt>{d.name}</dt><dd>{d.text}</dd></div>)}</dl>
        </section>

        <section className="content-block">
          <h2>{isUae ? "UAE pension assumptions and estimate limits" : isAustralia ? "How much tax will I pay in Australia?" : c.code === "in" ? "India estimate assumptions and exclusions" : c.code === "us" ? "US estimate assumptions and exclusions" : c.code === "uk" ? "UK estimate assumptions and exclusions" : c.code === "ca" ? "Canada estimate assumptions and exclusions" : c.code === "sg" ? "Singapore estimate assumptions and exclusions" : c.code === "ie" ? "Ireland estimate assumptions and exclusions" : `How to read this ${c.name} estimate`}</h2>
          {isUae ? (
            <>
              <p>The UAE Government states that the country does not levy income tax on individuals. This page uses that fact in its salary model. It does not estimate every payroll deduction, employer benefit, contract term or personal circumstance.</p>
              <p>The calculator has one optional field labeled “Pension % (UAE nationals only)”. No pension percentage is selected by default. If you enter a value, the current model applies it to annualized gross salary; it does not determine your eligibility, scheme, official rate or pensionable salary. Pension rules and contribution bases depend on the relevant authority and individual circumstances.</p>
              <p>The user-entered pension amount is therefore a simple scenario, not an official contribution calculation. The tool does not model separate GPSSA or Abu Dhabi Pension Fund rules, GCC home-country schemes, or all employer and payroll items. Check the authority and scheme that apply to you.</p>
              <p>For end-of-service benefits, use the separate <Link href="/tools/uae-gratuity-calculator">UAE Gratuity Calculator</Link>. This salary calculator does not calculate gratuity.</p>
              <ul className="steps source-links">
                <li><a href="https://u.ae/en/information-and-services/finance-and-investment/taxation/other-taxes" target="_blank" rel="noopener noreferrer">UAE Government: individual income tax guidance</a></li>
                <li><a href="https://gpssa.gov.ae/pages/en/help/faq/what-distribution-contributions-due-insured-individuals" target="_blank" rel="noopener noreferrer">GPSSA: contribution distribution for insured individuals</a></li>
                <li><a href="https://www.pension.gov.ae/Publications/20260408%20-%20Pension%20Guide_En.pdf" target="_blank" rel="noopener noreferrer">Abu Dhabi Pension Fund: pension law guide</a></li>
              </ul>
            </>
          ) : isAustralia ? (
            <>
              <p>The estimate uses Australian resident income-tax rates for the 2026-27 financial year, applies LITO where modeled, and reports the Medicare levy as a separate deduction. It treats gross salary as taxable income with no personal deductions, and assumes a single resident with no dependants for the levy-threshold calculation and no Medicare exemption.</p>
              <p>The ATO&apos;s current Medicare levy reduction page lists 2025-26 thresholds only: A$28,011 lower and A$35,013 upper for other taxpayers. As a 2026-27 threshold is not listed there, this calculator uses those latest published values rather than inventing a new threshold.</p>
              <p>Non-resident tax rates, family levy thresholds, HELP/HECS repayments, the Medicare Levy Surcharge, private-health-insurance rebates, offsets other than LITO and personal deductions are not included. The 12% employer-super estimate is shown separately and is never subtracted from take-home pay.</p>
              <p>Compare the result with your payslip and current ATO guidance. This estimate is for general information only and is not tax advice.</p>
              <ul className="steps source-links">
                <li><a href="https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents" target="_blank" rel="noopener noreferrer">ATO: Australian resident tax rates</a></li>
                <li><a href="https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/tax-offsets/tax-offsets-a-m/low-income-tax-offset" target="_blank" rel="noopener noreferrer">ATO: Low income tax offset</a></li>
                <li><a href="https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy/medicare-levy-reduction/medicare-levy-reduction-for-low-income-earners" target="_blank" rel="noopener noreferrer">ATO: Medicare levy reduction thresholds</a></li>
                <li><a href="https://www.ato.gov.au/tax-rates-and-codes/key-superannuation-rates-and-thresholds/super-guarantee" target="_blank" rel="noopener noreferrer">ATO: Super guarantee rate and maximum contribution base</a></li>
              </ul>
            </>
          ) : (
            <>
              <p>This page models take-home pay for {c.name} using the {c.taxYear} assumptions shown in the calculator and tables. Start with the gross salary and personal options that match your situation. The estimate applies the existing calculation logic to those inputs, then presents the modeled net amount and breakdown. The tax table and deduction notes explain the data currently supplied to this page; they do not confirm that every rule applies to an individual taxpayer.</p>
              <p>Use the result to compare scenarios or to understand which inputs affect the estimate. A salary quoted as CTC, gross pay, taxable income or basic pay can mean different things, so check that the field label matches the figure you enter. Country-specific rules, eligibility, tax residency, household circumstances, payroll timing and employer benefits may affect an actual assessment but are not all represented by this calculator.</p>
              <p>For a personal decision, compare the assumptions and output with your payslip, employer information and current official guidance. Update the inputs if your situation changes, and do not treat an estimate as an official tax calculation. The calculation and source details should be reviewed before each tax-year update.</p>
              <p>The default salary on this page is a sample for demonstrating the calculator; replace it with a relevant amount when exploring your own scenario. The displayed annual and monthly figures come from the same inputs, while the reference table shows other configured salary steps. Values can change as the page data and tax-year assumptions are updated, so note the applicable year when saving or sharing a result. A result cannot include information that is not represented by a field or rule in the current model.</p>
            </>
          )}
          <p><strong>Official source:</strong> {sourceNote.officialSource}<br/><strong>Data checked:</strong> {sourceNote.dataChecked}</p>
        </section>

        <section className="content-block">
          <h2>Salary after tax in {c.name} at common income levels</h2>
          <p>Click any salary for a full breakdown and monthly figures.</p>
          <SalaryTable c={c} />
        </section>

        <Faq items={c.faqs} />
        <RelatedLinks code={c.code} />
        <p className="disclaimer">Estimates only, based on {c.taxYear} rules for a standard employee. This is not tax advice — confirm your exact figures with your payslip, employer or a qualified adviser.</p>
      </div>
    </main>
  );
}
