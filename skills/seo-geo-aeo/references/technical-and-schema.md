# Technical SEO, Internationalization & JSON-LD Schema

Follow strict priority order: fix crawl/index/render blockers before on-page tweaks or schema polish.

---

## 1. Crawlability, Indexation & Rendering

- **HTTP & Robots:** Public pages must return `200`, avoid accidental `noindex` (meta or `X-Robots-Tag`), and not be blocked in `robots.txt`. Clean `404`/`410` for dead pages (avoid soft-404s).
- **XML Sitemap (`sitemap.xml`):** Include only canonical `200` indexable URLs; accurate `<lastmod>` dates only when content genuinely changed; reference in `robots.txt`.
- **SSR / Prerendering & JavaScript SEO:**
  - Deliver core semantic HTML (`<h1>`, main copy, links, primary product/page facts) in the initial HTML whenever possible rather than an empty `<div id="root"></div>`.
  - Ensure JS-rendered pages do not conflict with raw HTML on canonical, `noindex`, or links, and do not block critical JS/CSS/API assets in `robots.txt`.
  - **Audit trap:** `curl` and static HTML fetchers cannot see JS-injected DOM or JSON-LD. Always inspect **rendered DOM** (browser or headless renderer) on SPA/CMS sites before flagging missing metadata or schema.
- **Duplicate URLs & Redirects:** Enforce one canonical origin (HTTPS, consistent apex or `www` host, consistent trailing slash), use single-hop `301`/`308` redirects (no chains/loops), and deduplicate parameterized or identical pages to preserve crawl budget.

---

## 2. Performance, Mobile & Page Experience

- **Core Web Vitals targets (real users / CrUX, lab Lighthouse as diagnostic fallback):**
  - `LCP < 2.5s` (Largest Contentful Paint — preload hero image, optimize formats/sizes)
  - `INP < 200ms` (Interaction to Next Paint — avoid long main-thread tasks)
  - `CLS < 0.1` (Cumulative Layout Shift — explicit image/media dimensions, stable font loading)
- **Mobile & Semantics:** Responsive `<meta name="viewport">`, UTF-8 charset, clear separation between primary content and chrome/ads, clean semantic HTML (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`) for both users and assistive tech.

---

## 3. On-Page & Multilingual (`hreflang`)

- **Title tag:** Unique per page & locale, `50–60` chars, clear topic/brand without keyword stuffing.
- **Meta description:** Unique per page & locale, `145–160` chars, accurate value proposition.
- **Headings:** One descriptive `<h1>`, clean `<h2>`/`<h3>` hierarchy, no skipped heading levels for styling.
- **Robots meta:** Default `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` on public pages when snippet/image previews are desired.
- **Images & Social:** Descriptive `alt` text, modern formats (`WebP`/`AVIF`), absolute `og:image` / `twitter:image` URLs, consistent Open Graph & Twitter Cards.
- **Multilingual / Multi-regional:**
  - Clean locale URLs (`/` or `/en/`, `/ru/`, `/uz/`) with self-referencing `<link rel="canonical">`.
  - Bidirectional `<link rel="alternate" hreflang="...">` on every localized page + `x-default` (or matching sitemap `<xhtml:link>` clusters).
  - Match `<html lang="...">`, `og:locale`, and `og:locale:alternate`, and provide real `<a href>` language switcher links.

---

## 4. JSON-LD Structured Data (Current Google Support)

**Core rules:**
1. **Use JSON-LD** (`<script type="application/ld+json">`) linked cleanly via `@id` in a `@graph` when multiple entities exist (`Organization`, `WebSite`, `WebPage`, `Product`/`SoftwareApplication`/`Article`).
2. **100% Accuracy:** Only mark up facts actually visible on the page. Never fabricate ratings, review counts, prices, download counts, or unreleased URLs.
3. **Check Google Rich Result eligibility before recommending:** Schema.org validity does **not** mean Google shows a rich result.

**Retired Google Rich Results (do NOT promise rich results or penalize absence for these):**
- **`FAQPage`:** Google stopped showing FAQ rich results on **May 7, 2026** (including the former government/health exception). May still describe visible Q&A in Schema.org if explicitly desired, but never pitch it for Google rich results or penalize its absence.
- **`HowTo`:** Retired by Google in September 2023.
- **`WebSite` / `SearchAction` (Sitelinks Search Box):** Retired by Google in November 2024 (`WebSite` itself still supports site names).
- **`SpeakableSpecification`:** Narrow legacy/beta scope — do not treat as a general AEO requirement.

**Still-valuable standard JSON-LD types (when matching real page content):**
`Organization`, `WebSite`, `BreadcrumbList`, `Article`/`BlogPosting`, `Product` (with accurate `offers`), `SoftwareApplication`/`MobileApplication`, `LocalBusiness`, `Event`, `VideoObject`.
