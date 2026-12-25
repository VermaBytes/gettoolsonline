import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOnlineTool, onlineTools } from "@/lib/online-tools";
import { OnlineToolWorkspace } from "@/tools/OnlineToolWorkspace";
import { siteConfig } from "@/lib/site";
import { utilityContent } from "@/lib/utility-content";
import { Faq, faqSchema, crumbSchema } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() { return onlineTools.map((tool) => ({ slug: tool.slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const tool = getOnlineTool(slug); if (!tool) return {};
  const title = tool.seoTitle ?? `${tool.name} – Free Online Tool`;
  const hasPageSocialMetadata = tool.slug === "meta-tag-generator" || ["image-compressor", "image-resizer", "jpg-to-png", "webp-converter", "word-counter", "case-converter", "remove-duplicate-lines", "percentage-calculator", "age-calculator", "discount-calculator", "robots-txt-generator"].includes(tool.slug);
  return { title, description: tool.description, keywords: tool.keywords, alternates: { canonical: `${siteConfig.url}/utilities/${tool.slug}` }, ...(tool.status === "coming" ? { robots: { index: false, follow: true } } : {}), openGraph: { type: "website", title: `${title} | ${siteConfig.name}`, description: tool.description, url: `${siteConfig.url}/utilities/${tool.slug}`, siteName: siteConfig.name }, ...(hasPageSocialMetadata ? { twitter: { card: "summary_large_image" as const, title: `${title} | ${siteConfig.name}`, description: tool.description } } : {}) };
}

export default async function UtilityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const tool = getOnlineTool(slug); if (!tool) notFound();
  const approvedRelated: Record<string, string[]> = {
    "image-compressor": ["image-resizer", "jpg-to-png", "webp-converter"],
    "image-resizer": ["image-compressor", "jpg-to-png", "webp-converter"],
    "jpg-to-png": ["image-compressor", "image-resizer", "webp-converter"],
    "webp-converter": ["image-compressor", "image-resizer", "jpg-to-png"],
    "word-counter": ["case-converter", "remove-duplicate-lines"],
    "case-converter": ["word-counter", "remove-duplicate-lines"],
    "remove-duplicate-lines": ["word-counter", "case-converter"],
    "percentage-calculator": ["discount-calculator"],
    "age-calculator": [],
    "discount-calculator": ["percentage-calculator"],
    "robots-txt-generator": ["meta-tag-generator"],
  };
  const relatedSlugs = approvedRelated[tool.slug];
  const related = relatedSlugs
    ? relatedSlugs.flatMap((slug) => { const item = getOnlineTool(slug); return item?.status === "ready" ? [item] : []; })
    : onlineTools.filter((item) => item.status === "ready" && item.category === tool.category && item.slug !== tool.slug).slice(0, 3);
  const content = utilityContent[tool.slug];
  if (tool.status === "ready" && !content) throw new Error(`Missing editorial content for ready utility: ${tool.slug}`);
  const h1BySlug: Record<string, string> = {
    "image-compressor": "Image Compressor for JPG, PNG and WebP",
    "image-resizer": "Resize an Image by Pixel Dimensions",
    "jpg-to-png": "JPG to PNG Converter",
    "webp-converter": "Convert an Image to WebP",
    "word-counter": "Word and Character Counter",
    "case-converter": "Text Case Converter",
    "remove-duplicate-lines": "Remove Duplicate Lines from a List",
    "percentage-calculator": "Percentage of a Number Calculator",
    "age-calculator": "Calculate Age Between Two Dates",
    "discount-calculator": "Discount and Sale Price Calculator",
    "robots-txt-generator": "Robots.txt Generator for Basic Crawl Rules",
  };
  const schema = { "@context": "https://schema.org", "@type": "WebApplication", name: tool.name, url: `${siteConfig.url}/utilities/${tool.slug}`, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, description: tool.description };
  return <main className="page"><div className="container">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/tools">All tools</Link> / <span>{tool.name}</span></nav>
    <p className="tool-category-label">{tool.category}</p><h1 className="page-title">{tool.slug === "meta-tag-generator" ? "Free Meta Tag Generator" : h1BySlug[tool.slug] ?? tool.name}</h1><p className="page-lede">{tool.description}</p>
    <JsonLd data={[schema, ...(content ? [faqSchema(content.faqs), crumbSchema([{ name: "Home", url: siteConfig.url }, { name: "All tools", url: `${siteConfig.url}/tools` }, { name: tool.name, url: `${siteConfig.url}/utilities/${tool.slug}` }])] : [])]} />
    <OnlineToolWorkspace tool={tool} />
    {content && <>
      <section className="content-block"><h2>{tool.slug === "meta-tag-generator" ? "How to use the meta tag generator" : "How to use"}</h2><ol className="steps">{content.howTo.map((step) => <li key={step}>{step}</li>)}</ol></section>
      <article className="content-block"><h2>{tool.slug === "meta-tag-generator" ? "What the meta tag generator creates" : `About ${tool.name}`}</h2>{content.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</article>
      <section className="content-block"><h2>{tool.slug === "meta-tag-generator" ? "When to use these tags" : "Common use cases"}</h2><ul className="steps">{content.useCases.map((item) => <li key={item}>{item}</li>)}</ul><h2>{tool.slug === "meta-tag-generator" ? "Example metadata output" : "Example"}</h2>{content.examples.map((example) => <p key={example}>{example}</p>)}</section>
      <Faq items={content.faqs} />
      {tool.slug === "robots-txt-generator" && <p className="note">For Google-specific guidance, read <a href="https://developers.google.com/search/docs/crawling-indexing/robots/intro" target="_blank" rel="noreferrer">Google Search Central’s robots.txt documentation</a>.</p>}
      <p className="note">Last updated: <time dateTime={content.lastUpdated}>{new Date(`${content.lastUpdated}T00:00:00`).toLocaleDateString("en", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time></p>
    </>}
    {related.length > 0 && <section className="content-block related"><h2>{tool.slug === "meta-tag-generator" ? "Related SEO tools" : `Related ${tool.category.toLowerCase()}`}</h2><div className="link-grid">{related.map((item) => <Link key={item.slug} href={`/utilities/${item.slug}`}><b>{item.name}</b><span>{item.short}</span></Link>)}</div></section>}
  </div></main>;
}
