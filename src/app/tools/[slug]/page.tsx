import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tools, getTool, siteConfig } from "@/lib/site";
import { toolComponents } from "@/tools";
import { Faq, faqSchema, crumbSchema } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Flag } from "@/components/Flag";
import { calculatorGuides } from "@/lib/calculator-guides";

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTool(slug);
  if (!t) return {};
  const url = `${siteConfig.url}/tools/${t.slug}`;
  const socialTitle = slug === "bonus-calculator" ? `${t.title} | ${siteConfig.name}` : t.title;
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
  const structuredData = slug === "bonus-calculator" ? [app, breadcrumb] : [app, faqSchema(t.faqs), breadcrumb];
  const related = t.related.map((s) => getTool(s)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  return (
    <main className="page">
      <JsonLd data={structuredData} />
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/#salary-tools">{t.category}</Link> / <span>{t.name}</span></nav>
        <h1 className="page-title title-flag"><Flag code={t.flag} size={36} /> {slug === "bonus-calculator" ? "Bonus Calculator – Calculate Bonus Pay, Taxes & Take-Home Bonus" : t.name}</h1>
        <p className="page-lede">{t.short}</p>
        <Tool />
        {slug === "bonus-calculator" ? <article className="content-block">
          <p>{t.intro}</p>
          <h2>How to Calculate Your Bonus</h2>
          <p>For a percentage bonus, multiply annual salary by the bonus percentage and divide by 100. A $60,000 salary with a 10% bonus gives $60,000 × 10% ÷ 100 = <strong>$6,000 gross</strong>. To find the percentage from a known bonus, divide the bonus by annual salary and multiply by 100.</p>
          <h2>Bonus Payout Calculator – Calculate Your Total Bonus</h2>
          <p>Choose salary percentage to estimate an annual bonus or custom amount to enter a known gross payout. The gross bonus is the amount before withholding; the calculator then estimates federal and payroll deductions separately. Earlier regular wages and supplemental wages from the employer help model annual payroll thresholds.</p>
          <h2>How Much Will My Bonus Be Taxed?</h2>
          <p>There is no single rate that determines the final tax on every bonus. This estimate separates federal income-tax withholding, Social Security and Medicare, with optional Additional Medicare and state/local withholding. Your final income tax depends on your full tax return, and actual payroll withholding may differ from this simplified estimate.</p>
          <h2>How Bonus Tax Withholding Works in the USA</h2>
          <p>Employers may withhold federal income tax on supplemental wages using an IRS-permitted percentage method or, in some circumstances, the aggregate method. The method used can depend on how the bonus is paid and the employee&apos;s regular-wage withholding. This calculator models the percentage method; it does not determine the employer&apos;s payroll method.</p>
          <h2>Federal Bonus Tax Withholding Rate</h2>
          <p>For 2026, the optional percentage method generally uses 22% on eligible supplemental wages up to $1 million paid by the same employer during the calendar year, then 37% on the portion above $1 million. Earlier supplemental wages from that employer count toward the threshold. For example, after $990,000 in prior supplemental wages, a $20,000 bonus has $10,000 modeled at 22% and $10,000 at 37%, or $5,900 federal withholding.</p>
          <h2>Payroll Taxes on Bonuses – Social Security and Medicare</h2>
          <p>Bonuses are generally subject to employee Social Security withholding at 6.2% up to the 2026 wage base of $184,500. Regular wages and earlier supplemental wages use up part of that limit. Medicare withholding is 1.45% with no wage cap. When enabled, this estimate adds 0.9% Additional Medicare withholding on the part of current wages above the employer&apos;s $200,000 withholding threshold. That employer withholding threshold is not the same as the final Additional Medicare Tax threshold on a tax return.</p>
          <h2>How to Calculate Your Bonus After Tax</h2>
          <p>Subtract estimated federal withholding, Social Security, Medicare, optional Additional Medicare and any state/local amount you enter from the gross bonus. For example, a $1,000 bonus with no earlier wages and no state/local withholding has modeled deductions of $220 federal, $62 Social Security and $14.50 Medicare. Estimated take-home is $1,000 − $220 − $62 − $14.50 = <strong>$703.50</strong>.</p>
          <h2>Bonus Calculator Examples</h2>
          <div className="table-wrap"><table className="salary-table"><thead><tr><th>Scenario</th><th>Federal</th><th>Social Security</th><th>Medicare</th><th>Additional Medicare</th><th>Take-home estimate</th></tr></thead><tbody>
            <tr><td>$1,000 bonus; no prior wages</td><td>$220</td><td>$62</td><td>$14.50</td><td>$0</td><td>$703.50</td></tr>
            <tr><td>$5,000 bonus; $180,000 regular wages</td><td>$1,100</td><td>$279</td><td>$72.50</td><td>$0</td><td>$3,548.50</td></tr>
            <tr><td>$1,000 bonus; $184,500 regular wages</td><td>$220</td><td>$0</td><td>$14.50</td><td>$0</td><td>$765.50</td></tr>
            <tr><td>$20,000 bonus; $990,000 prior supplemental wages</td><td>$5,900</td><td>$0</td><td>$290</td><td>$180</td><td>$13,630</td></tr>
          </tbody></table></div>
          <p className="note">Examples use 0% state/local withholding. Additional Medicare withholding is enabled; the final example includes $180 because prior supplemental wages from the employer already exceed the $200,000 withholding threshold. Results are estimates, not final tax owed.</p>
          <h2>Sources and assumptions</h2>
          <p>These 2026 estimates use federal supplemental wage withholding of 22% / 37% above $1 million, employee Social Security at 6.2% up to $184,500, Medicare at 1.45%, and Additional Medicare withholding at 0.9% above $200,000 in wages paid by the employer. See the <a href="https://www.irs.gov/publications/p15">IRS Publication 15</a> and <a href="https://www.ssa.gov/OACT/COLA/cbb.html">Social Security Administration contribution and benefit base</a>. State/local withholding is only modeled from the rate entered by the user.
          </p>
          <h2>Related Salary Calculators</h2>
          <p>Compare a full salary estimate with the <Link href="/salary-calculator/united-states">US Salary Calculator</Link>, or explore a compensation change with the <Link href="/tools/salary-raise-calculator">Salary Raise Calculator</Link>.</p>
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
