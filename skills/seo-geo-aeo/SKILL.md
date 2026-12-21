---
name: seo-geo-aeo
description: >
  Audit, fix, or write SEO and AI-search-ready web pages across Google Search
  (including AI Overviews and AI Mode), ChatGPT Search, Perplexity, and Claude
  Search. Combines Google's official AI Optimization Guide with technical SEO,
  JSON-LD schema, multilingual hreflang, anti-spam AI-content guardrails, AI
  crawler access, and AI-agent readiness. Trigger ONLY when explicitly asked to
  audit, fix, or optimize a site, landing page, codebase, metadata, schema,
  hreflang, robots.txt, sitemap, or SEO/AI-search content.
license: MIT
---

# SEO & AI Search Optimization Skill

Google's primary-source principle governs every audit and edit:
> **Optimizing for generative AI search on Google is still SEO.** When community "GEO/AEO" advice contradicts Google's official documentation, follow Google for Google Search and label non-Google AI engine practices separately.

---

## Reference Routing

Load only the reference file(s) needed for the current task before auditing or editing:

| Task / Question | Load Reference |
|---|---|
| Google AI Overviews / AI Mode, GEO/AEO myths (`llms.txt`, chunking, mentions), AI-generated content spam risk, non-commodity copy, Search Console AI tracking, Local/Merchant Center | [references/google-ai-and-content.md](references/google-ai-and-content.md) |
| Crawlability, indexing, SSR/JS rendering, Core Web Vitals (`LCP`/`INP`/`CLS`), canonicals, `hreflang`, meta tags, JSON-LD schema & retired Google rich results | [references/technical-and-schema.md](references/technical-and-schema.md) |
| `robots.txt` for AI search vs training bots (`OAI-SearchBot` vs `GPTBot`, `Googlebot` vs `Google-Extended`, `Claude-SearchBot` vs `ClaudeBot`), `llms.txt`, AI browser agents & `UCP` | [references/ai-crawlers-and-agents.md](references/ai-crawlers-and-agents.md) |

---

## Operating Modes

Pick the narrowest mode that matches the request:
1. **Quick Audit:** Homepage + up to 6 key/localized routes (`robots.txt`, `sitemap.xml`, metadata, rendered HTML, schema).
2. **Full Audit:** All sitemap/localized entrypoints, source SEO templates, built `dist/` or rendered DOM, technical + content + AI-crawler parity.
3. **Fix / Implement:** Apply surgical code, metadata, `robots.txt`, `sitemap.xml`, canonical/`hreflang`, semantic HTML, or JSON-LD fixes directly in the codebase.
4. **Content / Copy Review:** Audit or draft SEO copy under strict anti-spam, non-commodity, and factual-accuracy guardrails.

---

## Step 1: Collect Real Evidence First

Never claim a tag, schema, or route is missing without inspecting actual source, built output, or rendered HTML.

1. **Codebase / Build:** Inspect SEO templates, layout `<head>`, route metadata, `robots.txt`, `sitemap.xml`, and built static/SSR HTML (`dist/`, `.next/`, etc.).
2. **Live URLs:** Fetch HTML + headers (`curl -sL`), `{domain}/robots.txt`, and `{domain}/sitemap.xml`.
   - **Critical `curl` limitation:** `curl` and static fetchers miss client-side JavaScript-injected DOM and JSON-LD (common in SPAs and CMS plugins). Whenever a site relies on CSR or injects schema via JS, verify the **rendered DOM** via browser inspection before claiming tags or JSON-LD are missing.
   - **Optional deep CLI crawl (on-demand only, zero permanent overhead):** When the user wants a comprehensive live crawl (398 rules, CWV, raw-vs-rendered DOM diff, broken links), run `npx @seomator/seo-audit <url>` temporarily.

---

## Step 2: Audit & Fix in Strict Priority Order

Fix upstream blockers before polishing downstream signals:

1. **Crawlability & Indexation:** HTTP status, accidental `noindex`, `robots.txt` rules, XML sitemap accuracy, Search Console "Search generative AI" inclusion eligibility.
2. **Rendering & Technical Foundations:** Real semantic content in initial HTML (SSR/prerender vs empty CSR shell), clean JS rendering, Core Web Vitals (`LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`), HTTPS, mobile usability, duplicate-URL elimination.
3. **Canonical & International (`hreflang`):** Clean self-referencing canonicals, bidirectional `hreflang` + `x-default`, matching `<html lang>` and `og:locale`.
4. **On-Page & Semantic Structure:** Unique locale titles (`50–60` chars) & descriptions (`145–160` chars), single `<h1>` with logical `<h2>`/`<h3>` tree, descriptive `alt` text, accessible DOM for humans and browser agents.
5. **Content Quality & Anti-Spam Guardrails:** Original non-commodity value, factual accuracy, up-to-date numbers, relevant images/video.
6. **Structured Data (`JSON-LD`):** Valid, visible-content-matched JSON-LD for currently supported Google rich results — never fabricated metrics, never chasing retired rich results.
7. **AI Crawlers & Multi-Engine Visibility:** Verify search-retrieval bots (`Googlebot`, `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`) separately from training bots (`Google-Extended`, `GPTBot`, `ClaudeBot`); treat `llms.txt` honestly as ignored by Google Search and optional for other LLM consumers.

---

## Non-Negotiable AI-Content & Anti-Spam Guardrails

When writing or reviewing SEO pages/copy with AI:
- **Never generate Scaled Content Abuse:** Refuse to mass-generate thin, repetitive doorway/keyword-variation pages just to chase "query fan-out" or manipulate search/AI rankings.
- **No commodity rewrites:** Do not paraphrase generic web knowledge that an LLM can already answer without visiting the site. Require real product facts, lived experience, original data, concrete examples, or clear proprietary specs.
- **Zero fabricated trust signals:** Never invent review counts, star ratings, download numbers, customer counts, publish/modified dates, or unreleased app store links in visible copy or JSON-LD.
- **No "AI-hack" busywork:** Do not artificially chop prose into robotic micro-chunks, stuff synonym/long-tail keyword lists, or fabricate third-party mentions.

---

## Scoring & Output Format (for Audits)

Present scores honestly as **audit heuristics**, never as Google-internal signals or predicted citation rates.

- **1–3 (Critical):** Empty CSR shell, accidental `noindex`, broken canonical/`hreflang`, spam/doorway risk, or invalid JSON-LD.
- **4–5 (Needs Work):** Weak SSR/rendering, missing metadata/canonical parity, thin commodity copy, or unintentional search-bot blocks.
- **6–7 (On Track):** Solid technical baseline with targeted metadata, schema, CWV, or content-depth gaps.
- **8–9 (Strong):** Clean crawl/SSR/i18n/schema foundations, genuine non-commodity content, clear bot & agent readiness.
- **10 (Model):** Exemplary technical, multilingual, factual, and agent-ready parity across routes.

Deliver a concise Markdown report:
1. **Executive Summary** + Dimension Scores (`Technical SEO`, `Content & E-E-A-T`, `AI Search & Agent Readiness` — each `/10`)
2. **Pages / Files Inspected** (`URL or File | Type | Method [Source / curl / Rendered]`)
3. **Prioritized Fixes** (`Priority [Critical / High / Medium / Quick Win] | Issue | Evidence | Exact Fix`)
4. **What's Working Well** + brief note on live signals that require first-party telemetry (Google Search Console Generative AI & Insights reports, real-user CrUX/CWV).
