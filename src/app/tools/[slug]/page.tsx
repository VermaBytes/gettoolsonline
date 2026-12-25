import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tools, getTool, siteConfig } from "@/lib/site";
import { toolComponents } from "@/tools";
import { Faq, faqSchema, crumbSchema } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Flag } from "@/components/Flag";
import { calculatorGuides } from "@/lib/calculator-guides";
import { countries } from "@/lib/countries";

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTool(slug);
  if (!t) return {};
  const url = `${siteConfig.url}/tools/${t.slug}`;
  const brandedSocialSlugs = ["bonus-calculator", "singapore-cpf-calculator", "india-new-vs-old-tax-regime-calculator", "india-epf-calculator", "uae-gratuity-calculator", "salary-raise-calculator", "hourly-to-salary-calculator"];
  const socialTitle = brandedSocialSlugs.includes(slug) ? `${t.title} | ${siteConfig.name}` : t.title;
  return { title: t.title, description: t.description, keywords: t.keywords, alternates: { canonical: url }, openGraph: { type: "website", url, title: socialTitle, description: t.description, siteName: siteConfig.name }, twitter: { card: "summary", title: socialTitle, description: t.description } };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTool(slug);
  const Tool = toolComponents[slug];
  if (!t || !Tool) notFound();
  const guide = calculatorGuides[slug];
  if (!guide) throw new Error(`Missing calculator guide for ${slug}`);
  const url = `${siteConfig.url}/tools/${t.slug}`;
  const app = { "@context": "https://schema.org", "@type": "WebApplication", name: t.name, url, applicationCategory: "FinanceApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, description: t.description };
  const breadcrumb = crumbSchema([{ name: "Home", url: siteConfig.url }, { name: t.category, url: `${siteConfig.url}/#salary-tools` }, { name: t.name, url }]);
  const structuredData = [app, faqSchema(t.faqs), breadcrumb];
  const related = t.related.map((s) => getTool(s)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  return (
    <main className="page">
      <JsonLd data={structuredData} />
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/#salary-tools">{t.category}</Link> / <span>{t.name}</span></nav>
        <h1 className="page-title title-flag"><Flag code={t.flag} size={36} /> {slug === "bonus-calculator" ? "US Bonus Calculator: Estimate Your Bonus After Tax" : slug === "singapore-cpf-calculator" ? "Singapore CPF Calculator: Estimate Employee and Employer Contributions" : slug === "india-new-vs-old-tax-regime-calculator" ? "Compare India’s New and Old Tax Regimes" : slug === "india-epf-calculator" ? "India EPF Corpus Calculator" : slug === "uae-gratuity-calculator" ? "UAE End-of-Service Gratuity Calculator" : slug === "salary-raise-calculator" ? "Compare Your Salary Raise and Estimated Take-Home Pay" : slug === "hourly-to-salary-calculator" ? "Convert Hourly Pay to Salary" : t.name}</h1>
        <p className="page-lede">{t.short}</p>
        <Tool />
        {slug === "bonus-calculator" ? <article className="content-block">
          <p>{t.intro}</p>
          <h2>Calculate a Bonus from Salary or a Custom Amount</h2>
          <p>For a percentage bonus, multiply annual salary by the bonus percentage and divide by 100. A $60,000 salary with a 10% bonus gives $60,000 × 10% ÷ 100 = <strong>$6,000 gross</strong>. To find the percentage from a known bonus, divide the bonus by annual salary and multiply by 100.</p>
          <h2>What This US Bonus Calculator Includes</h2>
          <p>Choose salary percentage to estimate a gross bonus or enter a custom amount. The tool generates a copyable estimate on this page; it does not connect to payroll, file a tax return, or determine your employer&apos;s withholding method. Earlier regular wages and supplemental wages from the same employer help model annual payroll thresholds.</p>
          <h2>What Is Withheld from a Bonus?</h2>
          <p>There is no single rate that determines the final tax on every bonus. This estimate separates federal income-tax withholding, Social Security and Medicare, with optional Additional Medicare and state/local withholding. Your final income tax depends on your full tax return, and actual payroll withholding may differ from this simplified estimate.</p>
          <h2>How Federal Bonus Withholding Works</h2>
          <p>Employers may withhold federal income tax on supplemental wages using an IRS-permitted percentage method or, in some circumstances, the aggregate method. The method used can depend on how the bonus is paid and the employee&apos;s regular-wage withholding. This calculator models the percentage method; it does not determine the employer&apos;s payroll method.</p>
          <h2>2026 Federal Supplemental Wage Method</h2>
          <p>For 2026, the optional percentage method generally uses 22% on eligible supplemental wages up to $1 million paid by the same employer during the calendar year, then 37% on the portion above $1 million. Earlier supplemental wages from that employer count toward the threshold. For example, after $990,000 in prior supplemental wages, a $20,000 bonus has $10,000 modeled at 22% and $10,000 at 37%, or $5,900 federal withholding.</p>
          <h2>Social Security and Medicare on Bonus Pay</h2>
          <p>Bonuses are generally subject to employee Social Security withholding at 6.2% up to the 2026 wage base of $184,500. Regular wages and earlier supplemental wages use up part of that limit. Medicare withholding is 1.45% with no wage cap. When enabled, this estimate adds 0.9% Additional Medicare withholding on the part of current wages above the employer&apos;s $200,000 withholding threshold. That employer withholding threshold is not the same as the final Additional Medicare Tax threshold on a tax return.</p>
          <h2>Estimate Bonus Take-Home Pay</h2>
          <p>Subtract estimated federal withholding, Social Security, Medicare, optional Additional Medicare and any state/local amount you enter from the gross bonus. For example, a $1,000 bonus with no earlier wages and no state/local withholding has modeled deductions of $220 federal, $62 Social Security and $14.50 Medicare. Estimated take-home is $1,000 − $220 − $62 − $14.50 = <strong>$703.50</strong>.</p>
          <h2>Example Bonus Withholding Estimates</h2>
          <div className="table-wrap"><table className="salary-table"><thead><tr><th>Scenario</th><th>Federal</th><th>Social Security</th><th>Medicare</th><th>Additional Medicare</th><th>Take-home estimate</th></tr></thead><tbody>
            <tr><td>$1,000 bonus; no prior wages</td><td>$220</td><td>$62</td><td>$14.50</td><td>$0</td><td>$703.50</td></tr>
            <tr><td>$5,000 bonus; $180,000 regular wages</td><td>$1,100</td><td>$279</td><td>$72.50</td><td>$0</td><td>$3,548.50</td></tr>
            <tr><td>$1,000 bonus; $184,500 regular wages</td><td>$220</td><td>$0</td><td>$14.50</td><td>$0</td><td>$765.50</td></tr>
            <tr><td>$20,000 bonus; $990,000 prior supplemental wages</td><td>$5,900</td><td>$0</td><td>$290</td><td>$180</td><td>$13,630</td></tr>
          </tbody></table></div>
          <p className="note">Examples use 0% state/local withholding and enable Additional Medicare withholding. The calculator uses regular wages and prior supplemental wages entered for this employer to estimate the displayed thresholds. These examples are estimates, not final tax owed.</p>
          <h2>Inputs and Limits of the Estimate</h2>
          <p>Enter year-to-date regular wages and prior supplemental wages paid by the same employer so the Social Security wage base and federal supplemental wage threshold can be modeled. Additional Medicare withholding uses the employer&apos;s $200,000 withholding threshold; it does not calculate final Additional Medicare Tax based on filing status. The tool does not calculate state or local rules: any such withholding is only the flat percentage you choose to enter. It does not install payroll settings, account for every deduction or benefit, or guarantee a particular paycheck or tax result.</p>
          <h2>Sources and assumptions</h2>
          <p>These 2026 estimates use the optional federal supplemental wage percentage method: 22% through $1 million and 37% on the excess, employee Social Security at 6.2% up to the $184,500 wage base, Medicare at 1.45%, and Additional Medicare withholding at 0.9% above the employer&apos;s $200,000 threshold. See <a href="https://www.irs.gov/publications/p15">IRS Publication 15 (2026)</a> and the <a href="https://www.irs.gov/taxtopics/tc560">IRS Additional Medicare Tax guidance</a>. The <a href="https://www.ssa.gov/OACT/COLA/cbb.html">Social Security Administration contribution and benefit base</a> publishes the wage base. State/local withholding is only modeled from the rate entered by the user.
          </p>
          <h2>Related Salary Calculators</h2>
          <p>Compare a full salary estimate with the <Link href="/salary-calculator/united-states">US Salary Calculator</Link>, or explore a compensation change with the <Link href="/tools/salary-raise-calculator">Salary Raise Calculator</Link>.</p>
        </article> : slug === "singapore-cpf-calculator" ? <article className="content-block">
          <p>{t.intro}</p>
          <h2>What CPF Is</h2>
          <p>Singapore’s Central Provident Fund is a social security savings system funded by CPF contributions. For an employee, the employee contribution is deducted from wages and the employer also pays a separate share. The displayed employer contribution is not an employee deduction.</p>
          <h2>How This CPF Calculator Works</h2>
          <p>Enter one gross monthly wage amount and select an age band. The tool treats that amount as Ordinary Wages, applies the 2026 full employee and employer rates separately, and limits the wage used in its estimate to S$8,000. It does not ask for nationality or PR year, monthly wage band, pay period history or other payroll details.</p>
          <h2>2026 Employee and Employer CPF Contribution Rates</h2>
          <p>The table shows the standard 2026 rates represented by this calculator, for Singapore Citizens and PRs from the third year of PR status with monthly wages above S$750.</p>
          <div className="table-wrap"><table className="salary-table"><thead><tr><th>Age band</th><th>Employee share</th><th>Employer share</th><th>Total</th></tr></thead><tbody>
            <tr><td>55 and below</td><td>20%</td><td>17%</td><td>37%</td></tr>
            <tr><td>Above 55 to 60</td><td>18%</td><td>16%</td><td>34%</td></tr>
            <tr><td>Above 60 to 65</td><td>12.5%</td><td>12.5%</td><td>25%</td></tr>
            <tr><td>Above 65 to 70</td><td>7.5%</td><td>9%</td><td>16.5%</td></tr>
            <tr><td>Above 70</td><td>5%</td><td>7.5%</td><td>12.5%</td></tr>
          </tbody></table></div>
          <h2>How Monthly Wages and Age Affect the Estimate</h2>
          <p>The monthly wage entered determines the base for both modeled shares, up to the S$8,000 Ordinary Wage ceiling in 2026. The selected age band determines the employee and employer percentages. CPF Board’s full rules also use wage bands, citizenship and PR status; age band rates change from the first day of the month after an employee’s 55th, 60th, 65th or 70th birthday.</p>
          <h2>Ordinary Wages, Additional Wages and Annual Limits</h2>
          <p>This tool only models a single month of Ordinary Wages. It does not include bonuses or other Additional Wages. CPF Board’s 2026 Additional Wage ceiling is calculated per employee, per employer and calendar year as S$102,000 minus Ordinary Wages subject to CPF for that year. The S$102,000 figure is the annual salary ceiling; the tool does not calculate it or combine Ordinary and Additional Wages.</p>
          <h2>Example CPF Contribution Calculation</h2>
          <p>With the default input of S$6,000 monthly wages and age 55 and below, the calculator uses 20% for the employee share and 17% for the employer share: S$6,000 × 20% = <strong>S$1,200 employee CPF</strong>; S$6,000 × 17% = <strong>S$1,020 employer CPF</strong>. It displays S$2,220 combined CPF and S$4,800 monthly take-home before income tax. This is a direct percentage estimate and does not apply CPF payroll rounding.</p>
          <h2>What the Estimate Includes and Excludes</h2>
          <p>The estimate includes the entered monthly wage capped at S$8,000, an age band, separate employee and employer percentage shares, and take-home before income tax after the employee share. It does not model graduated rates for first- or second-year PRs, the lower total-wage bands at or below S$750, Additional Wages, the annual Additional Wage ceiling, CPF payroll rounding, or all special employee categories. CPF Board rounds total contributions to the nearest dollar and drops cents from the employee share; this page’s simplified model preserves fractional amounts and displays two decimals. Check the official rules for your worker and wage details.</p>
          <h2>2027 CPF Contribution Changes</h2>
          <p>This page describes the calculator’s 2026 rates only. CPF Board has announced increases effective 1 January 2027 for employees above age 55 through 65: the standard total rate will rise from 34% to 35.5% for ages above 55 to 60, and from 25% to 26% for ages above 60 to 65. The calculator does not use those 2027 rates.</p>
          <h2>Official CPF Board Sources</h2>
          <p>See CPF Board’s <a href="https://www.cpf.gov.sg/employer/employer-obligations/how-much-cpf-contributions-to-pay">2026 contribution rates and computation guidance</a>, <a href="https://www.cpf.gov.sg/service/article/what-is-the-ordinary-wage-ow-ceiling">Ordinary Wage ceiling explanation</a>, <a href="https://www.cpf.gov.sg/service/article/how-do-i-calculate-the-additional-wage-aw-ceiling-and-the-amount-that-attracts-cpf-contributions">Additional Wage ceiling method</a>, and <a href="https://www.cpf.gov.sg/employer/infohub/news/cpf-related-announcements/new-contribution-rates">announced 2027 contribution changes</a>.</p>
          <h2>Related Singapore Salary Calculator</h2>
          <p>For a wider estimate of Singapore take-home pay and income tax, see the <Link href="/salary-calculator/singapore">Singapore Salary Calculator</Link>. Its calculation covers a different set of income and tax assumptions.</p>
        </article> : slug === "india-new-vs-old-tax-regime-calculator" ? <article className="content-block">
          <p>{t.intro}</p>
          <h2>What the New and Old Regime Comparison Shows</h2>
          <p>Enter one annual gross salary or CTC amount. The model runs that amount through its configured new- and old-regime scenarios and displays both tax totals and monthly in-hand estimates. It highlights which modeled tax total is lower; it does not choose, declare or file a regime for you.</p>
          <h2>One Combined Old-Regime Deductions Input</h2>
          <p>The second field accepts a single combined amount. It does not separate HRA, 80C, 80D, home-loan interest or other claims, and it cannot verify eligibility or supporting documents. Entering an amount does not make a deduction allowable.</p>
          <h2>EPF Assumption and Deduction Interaction</h2>
          <p>The current model assumes basic pay is 40% of salary or CTC and estimates employee EPF at 12% of that assumed basic. It counts modeled EPF toward its old-regime 80C cap while passing the combined deduction field separately. Because the input does not break deductions into categories, it cannot reconcile actual EPF with an 80C amount or prevent all overlap. Treat the comparison as a scenario.</p>
          <h2>Tax Year, Financial Year and Assessment Year Labels</h2>
          <p>The existing calculator data is labeled FY 2026-27 and includes legacy section references in its old-regime assumptions. The Income Tax Department says Tax Year 2026-27 under the Income Tax Act, 2025 applies to FY 2026-27 income from 1 April 2026; AY 2026-27 under the earlier Act concerns FY 2025-26 income. The labels are not interchangeable. This page explains the distinction but does not certify that every configured slab, rebate or deduction matches either legal framework.</p>
          <h2>Worked Example from the Current Model</h2>
          <p>With the default ₹18,00,000 salary and ₹3,50,000 combined old-regime deduction input, the current model shows ₹1,50,800 new-regime tax and ₹2,14,843 old-regime tax. Its monthly in-hand outputs are ₹1,30,233 and ₹1,24,896. These are current code outputs, not official tax results.</p>
          <h2>Official Income Tax Department Guidance</h2>
          <ul className="steps source-links"><li><a href="https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/income-tax-calculator-um" target="_blank" rel="noopener noreferrer">Income Tax Department: calculator and regime comparison manual</a></li><li><a href="https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/objective-and-scope-new-act" target="_blank" rel="noopener noreferrer">Income Tax Department: Income Tax Act, 2025 and tax-year transition</a></li></ul>
          <p>Compare with the <Link href="/salary-calculator/india">India Salary Calculator</Link> or review the separate <Link href="/tools/india-epf-calculator">India EPF Calculator</Link>.</p>
        </article> : slug === "india-epf-calculator" ? <article className="content-block">
          <p>{t.intro}</p>
          <h2>Inputs and Projection Period</h2>
          <p>The projection uses monthly basic pay plus DA, current age, retirement age, current balance, annual increment and one editable annual interest rate. It increases the modeled monthly pay once per year, adds modeled monthly contributions and applies monthly growth. It does not import your EPFO records.</p>
          <h2>Employee EPF, Employer EPF and EPS in This Model</h2>
          <p>The model adds the employee contribution at 12% of entered monthly basic plus DA to the projected EPF balance. It estimates the employer EPF portion as the employer 12% share less an 8.33% EPS allocation capped at ₹15,000 of monthly wages. This is the current model’s calculation description, not a statement that every worker’s contributions are handled this way.</p>
          <h2>EPF Coverage Ceiling and EPS Wage Cap</h2>
          <p>The code’s ₹15,000 EPS cap is distinct from the statutory wage ceiling for mandatory EPF coverage. A Government of India announcement reported that mandatory coverage’s statutory ceiling increased to ₹25,000 effective 17 September 2026. This projection does not decide coverage eligibility or resolve every EPS case. Check the applicable scheme and employer records.</p>
          <h2>Interest Assumption and Monthly Compounding</h2>
          <p>The entered annual rate is divided by 12 and applied to the modeled balance each month for the full projection. EPFO interest declarations are financial-year specific, and actual account histories vary. A single rate across decades is a simplifying assumption; it is not a forecast or guarantee.</p>
          <h2>Worked Example from the Current Model</h2>
          <p>With the default ₹50,000 monthly basic plus DA, age 28 to 58, zero opening balance, 6% increment and 8.25% entered rate, the current model projects ₹3,34,20,169 after 30 years. It is not an official EPFO account value.</p>
          <h2>Official EPFO and Government References</h2>
          <ul className="steps source-links"><li><a href="https://www.epfindia.gov.in/site_en/FAQ.php" target="_blank" rel="noopener noreferrer">EPFO: member and contribution FAQs</a></li><li><a href="https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2234502&amp;lang=2&amp;reg=48" target="_blank" rel="noopener noreferrer">PIB: EPF interest recommendation for FY 2025-26</a></li><li><a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2313106&amp;lang=2&amp;reg=48" target="_blank" rel="noopener noreferrer">PIB: mandatory EPF coverage ceiling announcement</a></li></ul>
          <p>For a salary-level estimate, see the <Link href="/salary-calculator/india">India Salary Calculator</Link> or compare regime scenarios with the <Link href="/tools/india-new-vs-old-tax-regime-calculator">India Tax Regime Calculator</Link>.</p>
        </article> : slug === "uae-gratuity-calculator" ? <article className="content-block">
          <p>{t.intro}</p>
          <h2>Basic Salary and Service Period Used</h2>
          <p>Enter last monthly basic salary, service years and extra months. The current model converts monthly basic salary to a daily amount by dividing by 30. It does not accept total package, contract type, worker category or unpaid-absence history.</p>
          <h2>Modeled Service Days and Cap</h2>
          <p>The existing code uses 21 days per year through year five and 30 days per year after that, prorates the entered months, and caps the result at 24 monthly basic salaries. It returns zero before one modeled year. These are the current calculator assumptions; the tool does not determine legal eligibility or apply every work-pattern rule.</p>
          <h2>Important Limit on the Misconduct Checkbox</h2>
          <p>Selecting “Dismissed for serious misconduct” currently forces the displayed amount to zero. Do not interpret that switch as a legal rule or entitlement decision. Article 39 of Federal Decree-Law No. 33 of 2021 states that dismissal as a disciplinary sanction preserves the worker’s end-of-service gratuity right. The relevant facts and legal framework require separate verification.</p>
          <h2>Worked Example from the Current Model</h2>
          <p>With AED 10,000 monthly basic and 8 years entered, and the checkbox off, the current model shows 195 days and AED 65,000. This output does not establish that a particular employee is entitled to that amount.</p>
          <h2>Official UAE Labour Guidance</h2>
          <ul className="steps source-links"><li><a href="https://uaelegislation.gov.ae/en/legislations/1541" target="_blank" rel="noopener noreferrer">UAE Federal Decree-Law No. 33 of 2021</a></li><li><a href="https://www.mohre.gov.ae/en/guidance-and-awareness-portal-new/employee-companies/dear-worker-know-your-rights" target="_blank" rel="noopener noreferrer">MoHRE: worker rights and end-of-service benefits</a></li></ul>
          <p>For a separate salary estimate, see the <Link href="/salary-calculator/uae">UAE Salary Calculator</Link>.</p>
        </article> : slug === "salary-raise-calculator" ? <article className="content-block">
          <p>{t.intro}</p>
          <h2>Current Salary, Raise Percentage and New Gross Salary</h2>
          <p>Enter current annual salary and a raise percentage. The model calculates a new annual gross salary by applying the percentage to the current amount. When you change country, the salary field resets to that country’s configured sample salary.</p>
          <h2>Compare Modeled Gross and Net Pay</h2>
          <p>The result shows net pay before and after the raise, new gross pay, annual and monthly net difference, and the modeled share of the gross increase kept after modeled deductions. “Net” comes from the selected country’s built-in calculator defaults; the page does not collect all personal filing, province, benefit or payroll inputs.</p>
          <h2>Country Assumptions and Limits</h2>
          <p>This is a comparison of built-in scenarios, not an exact payroll estimate. It inherits each country page’s limitations. The Singapore salary model has documented CPF ceiling and fixed relief limitations; the Ireland model uses a simplified annual PRSI assumption. Review those pages before interpreting those comparisons.</p>
          <h2>Worked Example from the Current Model</h2>
          <p>With the default UK country, £50,000 salary and 10% raise, the model changes gross pay to £55,000 and shows net pay moving from £39,520 to £42,457: a modeled £2,938 annual difference, or about £245 per month.</p>
          <h2>Compare with a Country Salary Calculator</h2>
          <p>Open the country-specific salary calculator for its inputs, assumptions and official references. Those pages are separate models and may expose different options.</p>
          <div className="chip-row">{countries.map((country) => <Link key={country.code} href={`/salary-calculator/${country.slug}`}>{country.name}</Link>)}</div>
          <p>You can also convert a pay rate with the <Link href="/tools/hourly-to-salary-calculator">Hourly to Salary Calculator</Link>.</p>
        </article> : slug === "hourly-to-salary-calculator" ? <article className="content-block">
          <p>{t.intro}</p>
          <h2>Convert Hourly Pay to Annual Salary</h2>
          <p>In hourly-to-salary mode, the calculator multiplies hourly rate by hours per week and paid weeks per year. The displayed annual amount is gross and before tax.</p>
          <h2>Convert Annual Salary to an Hourly Rate</h2>
          <p>In salary-to-hourly mode, the model divides annual salary by hours per week multiplied by paid weeks. Enter positive hours and weeks for a meaningful hourly figure.</p>
          <h2>Monthly, Weekly and Daily Gross Equivalents</h2>
          <p>Monthly pay is annual pay divided by 12. Weekly pay is annual pay divided by paid weeks. Daily pay is annual pay divided by paid weeks and five days. This five-day convention is an arithmetic comparison and does not infer shift length from weekly hours.</p>
          <h2>Worked Example</h2>
          <p>At $25 per hour, 40 hours per week and 52 paid weeks, the current model shows $52,000 annual, about $4,333 monthly, $1,000 weekly and $200 daily under its five-day convention. All values are gross and before tax.</p>
          <h2>What This Conversion Does Not Include</h2>
          <p>Overtime, bonuses, commissions, paid holidays, unpaid leave and changing schedules are not modeled. Use your actual paid schedule when comparing jobs or compensation offers.</p>
          <p>For a modeled raise comparison, see the <Link href="/tools/salary-raise-calculator">Salary Raise Calculator</Link>. For tax estimates, choose the applicable country salary calculator:</p>
          <div className="chip-row">{countries.map((country) => <Link key={country.code} href={`/salary-calculator/${country.slug}`}>{country.name}</Link>)}</div>
        </article> : <article className="content-block">
          <p>{t.intro}</p><h2>How to use this calculator</h2><ol className="steps">{t.steps.map((s) => <li key={s}>{s}</li>)}</ol><h2>Formula and calculation</h2><p className="formula">{t.formula}</p><h2>About this estimate</h2>{guide.explanation.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<p>Use the result as a scenario to review, not as a decision by itself. Confirm that every input uses the period and unit shown beside its field, and keep the assumptions with any comparison you share. Recheck important results against current official information and the records that apply to you.</p><h2>Worked example</h2><p>{t.example}</p>
        </article>}
        <Faq items={t.faqs} title={slug === "bonus-calculator" ? "Frequently Asked Questions" : undefined} />
        {related.length > 0 && (
          <section className="content-block related"><h2>More calculators</h2>
            <div className="link-grid">{related.map((x) => <Link key={x.slug} href={`/tools/${x.slug}`}><Flag code={x.flag} size={28} /><b>{x.name}</b><span>{x.short}</span></Link>)}</div>
          </section>
        )}
        <p className="note"><strong>Source:</strong> {guide.sourceNote}</p>
        <p className="note"><strong>Content updated:</strong> <time dateTime={guide.lastUpdated}>{new Date(`${guide.lastUpdated}T00:00:00`).toLocaleDateString("en", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time></p>
        <p className="disclaimer">Estimates for planning only, not tax or legal advice. Confirm current rules and your own figures with official sources or a qualified adviser.</p>
      </div>
    </main>
  );
}
