import Link from "next/link";
import type { Metadata } from "next";
import { CATEGORIES, PRODUCTS, SITE, getProduct, type Product } from "@/data/catalog";
import { COMPARATIFS, GUIDES, type Guide } from "@/data/guides";
import { ProductCard } from "@/components/ProductCard";
import { AffiliateButton } from "@/components/AffiliateButton";
import { clip, organizationSchema } from "@/lib/seo";

/** Curated home selection: body care first, plus the makeup converter. */
const SELECTION_SLUGS = [
  "ceramide-moisturizing-cream",
  "raw-shea-butter-16oz",
  "neutrogena-body-oil-light-sesame",
  "cliganic-jojoba-oil-4oz",
  "fractionated-coconut-oil-16oz",
  "ilia-multi-stick-cheek-lip",
];

/** Curated home guides: the body-care pillar first, then makeup. */
const GUIDES_HOME = [
  "essential-oils-for-body-care",
  "body-oil-before-or-after-lotion",
  "dry-body-oil-vs-body-lotion",
  "fragrance-free-body-oil-sensitive-skin",
  "beginner-makeup-routine-5-steps",
  "party-makeup-dry-skin",
];

/** Curated home comparisons: body care first. */
const COMPARISONS_HOME = [
  "body-oil-vs-body-lotion",
  "shea-butter-vs-body-oil",
  "oil-body-wash-vs-body-wash",
  "concealer-vs-corrector-dry-skin",
  "best-foundation-for-dry-skin",
  "one-step-brush-vs-powerful-dryer",
  "best-hot-air-brush-2026",
];

export const metadata: Metadata = {
  title: clip("Éclatia — Body Care, Makeup & Skincare Guides", 50),
  description: clip(SITE.description, 155),
  alternates: { canonical: "/" },
};

export default function Home() {
  const selection = SELECTION_SLUGS
    .map((s) => PRODUCTS.find((p) => p.slug === s && p.statut === "active"))
    .filter((p): p is Product => Boolean(p));
  const guidesHome = GUIDES_HOME
    .map((s) => GUIDES.find((g) => g.slug === s))
    .filter((g): g is Guide => Boolean(g));
  const comparisonsHome = COMPARISONS_HOME
    .map((s) => COMPARATIFS.find((g) => g.slug === s))
    .filter((g): g is Guide => Boolean(g));
  const topPick = getProduct("ceramide-moisturizing-cream") ?? PRODUCTS[0];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.nom,
    url: "https://guide-beaute.pages.dev",
    description: SITE.description,
    potentialAction: {
      "@type": "SearchAction",
      target: "https://guide-beaute.pages.dev/search?q={query}",
      "query-input": "required name=query",
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }} />

      <section className="hero">
        <div>
          <span className="hero-eyebrow">✦ Independent beauty guide — body care, makeup, skincare</span>
          <h1>Find the beauty care that is truly made for you.</h1>
          <p className="lead">
            {SITE.nom} compares body care, makeup, facial skincare and hair tools with verifiable criteria.
            No fake reviews, no invented prices: clear fact sheets, then a direct link to the retailer.
          </p>
          <form className="hero-search" role="search" action="/search" method="get">
            <input name="q" placeholder="E.g. body oil, ceramide cream, mascara…" aria-label="Search a product or category" />
            <button className="btn btn-primary" type="submit">Search</button>
          </form>
          <div className="chips">
            {CATEGORIES.map((c) => (
              <Link key={c.slug} className="chip" href={`/category/${c.slug}`}>{c.nom}</Link>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
            <Link className="btn btn-primary" href="/comparisons">Browse comparisons</Link>
            <Link className="btn btn-ghost" href="/guides">Beginner guides</Link>
          </div>
        </div>
        <div className="hero-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/guides/essential-oils-body-care.jpg" alt="An unlabeled amber glass bottle of golden body oil on a cream linen towel with a sprig of dried lavender and a folded waffle towel (illustrative photo)" />
          <div className="hero-card-body">
            <strong>Our promise</strong>
            <p style={{ margin: "4px 0 0", color: "var(--muted)", fontSize: "0.92rem" }}>
              Every recommendation explains <em>for whom</em> and <em>why</em>. Prices are checked at the retailer when you click.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="recommandes">
        <div className="section-head">
          <div><h2>Recommended products</h2><p>Picks used across the guides — body care, makeup and daily essentials, with no jargon.</p></div>
          <Link href="/comparisons">All comparisons →</Link>
        </div>
        <div className="grid-3">
          {selection.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>

      <section className="section" id="categories">
        <div className="section-head">
          <div><h2>Popular categories</h2><p>Browse by need, not by brand.</p></div>
        </div>
        <div className="grid-4">
          {CATEGORIES.map((c) => (
            <article key={c.slug} className="card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="cover" src={c.image} alt={c.imageAlt} loading="lazy" />
              <div className="card-body">
                <h3><Link href={`/category/${c.slug}`}>{c.nom}</Link></h3>
                <p className="muted">{c.description}</p>
                <Link className="btn btn-ghost btn-small" href={`/category/${c.slug}`}>Explore</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div><h2>Featured comparisons</h2><p>Body care, makeup and hair tools: the questions you actually type into Google.</p></div>
          <Link href="/comparisons">All →</Link>
        </div>
        <div className="grid-3">
          {comparisonsHome.map((g) => (
            <article key={g.slug} className="card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="cover" src={g.image} alt={g.imageAlt} loading="lazy" />
              <div className="card-body">
                <span className="badge">Comparison · {g.lectureMin} min</span>
                <h3><Link href={`/comparisons/${g.slug}`}>{g.titre}</Link></h3>
                <p className="muted">{g.description}</p>
                <Link className="btn btn-ghost btn-small" href={`/comparisons/${g.slug}`}>Read</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div><h2>Buying guides</h2><p>Step by step for body care, makeup and skincare — even as a beginner.</p></div>
          <Link href="/guides">All {GUIDES.length} guides →</Link>
        </div>
        <div className="grid-3">
          {guidesHome.map((g) => (
            <article key={g.slug} className="card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="cover" src={g.image} alt={g.imageAlt} loading="lazy" />
              <div className="card-body">
                <span className="badge">Guide · {g.lectureMin} min</span>
                <h3><Link href={`/guides/${g.slug}`}>{g.titre}</Link></h3>
                <p className="muted">{g.description}</p>
                <Link className="btn btn-ghost btn-small" href={`/guides/${g.slug}`}>Read</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="affiliate-box">
          <div>
            <h2 style={{ margin: 0, fontFamily: "var(--font-display)" }}>Our anti-fake-review method</h2>
            <p style={{ margin: "6px 0 0", color: "#d9c4b4" }}>No invented tests, no fictional discounts. Public criteria, manufacturer sources, dated updates.</p>
          </div>
          <AffiliateButton url={topPick.urlAffiliation} productSlug={topPick.slug} category={topPick.categorie} merchant={topPick.marchand} label={`See ${topPick.nom}`} variant="affiliate" />
        </div>
      </section>
    </>
  );
}
