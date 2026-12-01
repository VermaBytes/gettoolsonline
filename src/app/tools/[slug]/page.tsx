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
  return { title: t.title, description: t.description, keywords: t.keywords, alternates: { canonical: url }, openGraph: { type: "website", url, title: t.title, description: t.description, siteName: siteConfig.name }, twitter: { card: "summary", title: t.title, description: t.description } };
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
  const related = t.related.map((s) => getTool(s)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  return (
    <main className="page">
      <JsonLd data={[app, faqSchema(t.faqs), crumbSchema([{ name: "Home", url: siteConfig.url }, { name: t.category, url: `${siteConfig.url}/#salary-tools` }, { name: t.name, url }])]} />
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/#salary-tools">{t.category}</Link> / <span>{t.name}</span></nav>
        <h1 className="page-title title-flag"><Flag code={t.flag} size={36} /> {slug === "bonus-calculator" ? "Bonus Calculator: Calculate Bonus Pay & Taxes" : t.name}</h1>
        <p className="page-lede">{t.short}</p>
        <Tool />
        {slug === "bonus-calculator" ? <article className="content-block">
          <p>{t.intro}</p>
          <h2>How to Calculate a Bonus</h2>
          <p>Multiply annual salary by the bonus percentage, then divide by 100. For example, an employee with a $60,000 annual salary and a 10% bonus receives a gross bonus of $60,000 × 10% = <strong>$6,000</strong>, before withholding.</p>
          <p>For a custom bonus, enter the gross dollar amount directly. A commission or other supplemental wage can also be entered as a custom amount when you want to explore its estimated withholding.</p>
          <h2>How Bonus Tax Withholding Works in the United States</h2>
          <p>For 2026, this calculator models the simplified federal percentage method: 22% of supplemental wages within the employer&apos;s $1 million annual threshold, then 37% only on the portion above that threshold. Prior supplemental wages count toward the threshold. For example, if $990,000 was already paid and a $20,000 bonus is paid, $10,000 is withheld at 22% and $10,000 at 37%, for $5,900 federal withholding.</p>
          <p>Employers may use other permitted methods, including the aggregate method, depending on payroll circumstances. This calculator does not decide which method an employer uses and does not claim every bonus is withheld at 22%.</p>
          <h2>How Social Security and Medicare Affect Your Bonus</h2>
          <p>In 2026, employee Social Security withholding is 6.2% on wages up to the $184,500 annual wage base. Regular pay and earlier supplemental wages already use up part of that base. Medicare withholding is 1.45% on covered wages and has no wage cap. This estimate also includes 0.9% Additional Medicare withholding on the portion of current wages that takes employer-paid wages over $200,000, when enabled.</p>
          <h2>Bonus Tax Withholding vs. Actual Tax</h2>
          <p>Withholding is money sent in during the year toward taxes. Your final federal income tax depends on your full tax return, including filing status, deductions, credits and other income. The employer&apos;s $200,000 Additional Medicare withholding trigger also differs from the filing thresholds used to work out final Additional Medicare Tax. A paycheck estimate is not a prediction of a refund or balance due.</p>
          <h2>How to Calculate Your Take-Home Bonus</h2>
          <p>Subtract estimated federal income tax withholding, Social Security, Medicare, Additional Medicare and any state/local amount you choose to enter from the gross bonus. Hypothetical example: on a $1,000 bonus with no earlier wages or bonuses and a 0% state/local rate, the model estimates $220 federal, $62 Social Security and $14.50 Medicare withholding. Estimated take-home is $1,000 − $220 − $62 − $14.50 = <strong>$703.50</strong>.</p>
          <h2>Bonus Calculator Examples</h2>
          <div className="table-wrap"><table className="salary-table"><thead><tr><th>Scenario</th><th>Federal</th><th>Social Security</th><th>Medicare</th><th>Take-home estimate</th></tr></thead><tbody>
            <tr><td>$1,000 bonus; no prior wages</td><td>$220</td><td>$62</td><td>$14.50</td><td>$703.50</td></tr>
            <tr><td>$5,000 bonus; $180,000 regular wages</td><td>$1,100</td><td>$279</td><td>$72.50</td><td>$3,548.50</td></tr>
            <tr><td>$1,000 bonus; $184,500 regular wages</td><td>$220</td><td>$0</td><td>$14.50</td><td>$765.50</td></tr>
            <tr><td>$20,000 bonus; $990,000 prior supplemental wages</td><td>$5,900</td><td>$0</td><td>$290</td><td>$13,630*</td></tr>
          </tbody></table></div>
          <p className="note">*With Additional Medicare withholding enabled, the $990,000 prior wages put wages above the employer&apos;s $200,000 trigger, so another $180 is withheld in this scenario. All examples use 0% state/local withholding and do not establish final tax owed.</p>
          <h2>Sources and assumptions</h2>
          <p>2026 assumptions: federal supplemental wage withholding of 22% / 37% above $1 million, employee Social Security at 6.2% up to $184,500, Medicare at 1.45%, and employer Additional Medicare withholding at 0.9% above $200,000. See the <a href="https://www.irs.gov/publications/p15">IRS 2026 Publication 15</a> and <a href="https://www.ssa.gov/OACT/COLA/cbb.html">SSA contribution and benefit base</a>. Prior supplemental wages are included for these payroll thresholds. Actual payroll treatment may differ.
          </p>
          <h2>Related Tools</h2>
          <p>Compare a full salary estimate with the <Link href="/salary-calculator/united-states">US Salary Calculator</Link>, or explore a compensation change with the <Link href="/tools/salary-raise-calculator">Salary Raise Calculator</Link>.</p>
        </article> : <article className="content-block">
          <p>{t.intro}</p><h2>How to use this calculator</h2><ol className="steps">{t.steps.map((s) => <li key={s}>{s}</li>)}</ol><h2>Formula and calculation</h2><p className="formula">{t.formula}</p><h2>About this estimate</h2>{guide.explanation.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<p>Use the result as a scenario to review, not as a decision by itself. Confirm that every input uses the period and unit shown beside its field, and keep the assumptions with any comparison you share. Recheck important results against current official information and the records that apply to you.</p><h2>Worked example</h2><p>{t.example}</p>
        </article>}
        <Faq items={t.faqs} />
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
