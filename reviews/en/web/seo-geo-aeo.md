# `seo-geo-aeo` (Lean SEO, AI-Search & Agent-Readiness Skill Aligned with Google's Official AI Guide)

[🇺🇿 O'zbekcha](../../web/seo-geo-aeo.md) | **🇬🇧 English** | [🇷🇺 Русский](../../ru/web/seo-geo-aeo.md)

- **Source:** [skills/seo-geo-aeo/SKILL.md](../../../skills/seo-geo-aeo/SKILL.md)
- **Category:** `Web` *(Technical SEO, Google AI Overviews / AI Mode, ChatGPT / Perplexity / Claude Search, JSON-LD, `hreflang`, AI-agent readiness)*
- **Type:** `Skill` *(`SKILL.md` + `3` on-demand `references/` files, `~266` lines total, zero external dependencies)*
- **Quality Score:** **9.0 / 10**
- **How Often Needed:** **5.5 / 10**
- **Recommended Scope:** `Global (-g)`
- **Using Since:** `2026-12-21`
- **Current Status:** `✅ Using` *(synced across all global agent hosts, `skillshare audit` — `0` findings)*

---

## 1. What It Is & How It Works

> [!IMPORTANT]
> **In Plain Words (Main Job & Value):** Many community "AI SEO / GEO" skills still enforce myths Google explicitly ignores (mandatory `llms.txt`, artificial content chunking, retired `FAQPage` rich results) or bloat context with 30+ sub-skills. `seo-geo-aeo` packs Google's official *AI Optimization Guide*, strict technical SEO priority ordering, anti-spam AI-content guardrails (*Scaled Content Abuse*), and accurate AI crawler separation (`OAI-SearchBot` vs. `GPTBot`, `Googlebot` vs. `Google-Extended`) into one lean, zero-bloat skill.

Structured with progressive **Reference Routing** across 4 Markdown files:

1. **`SKILL.md` (~92 lines) — core workflow:**
   - **4 modes:** `Quick Audit`, `Full Audit`, `Fix / Implement`, `Content / Copy Review`.
   - **7-step priority order:** crawl/index/robots blockers -> SSR/JS rendering & Core Web Vitals (`LCP/INP/CLS`) -> canonical/`hreflang` -> on-page & semantic HTML -> non-commodity content -> accurate JSON-LD -> AI crawlers.
   - **Anti-spam red lines:** blocks mass-generated doorway/fan-out pages (*Scaled Content Abuse*), generic commodity rewrites, fabricated ratings/metrics, and artificial chunking.
   - **Optional on-demand CLI:** knows to run `npx @seomator/seo-audit <url>` temporarily when a deep live crawl is needed, with `0` permanent install/MCP overhead.
2. **`references/google-ai-and-content.md` (~64 lines):** Google's official `ai-optimization-guide` synthesis (`RAG`, `query fan-out`, Search Console *Search generative AI* eligibility control), Google vs. other AI engines myth-busting matrix, `Who / How / Why` test, Merchant Center AI image/copy labeling, and Search Console Generative AI / Insights reporting.
3. **`references/technical-and-schema.md` (~57 lines):** `curl` CSR JSON-LD detection trap, Core Web Vitals thresholds, bidirectional `hreflang`, and current retired Google rich results (`FAQPage` retired May 7, 2026; `HowTo` Sept 2023; `SearchAction` sitelinks search box Nov 2024).
4. **`references/ai-crawlers-and-agents.md` (~54 lines):** Verified matrix separating search/citability crawlers (`Googlebot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Applebot`) from model-training bots (`Google-Extended`, `GPTBot`, `ClaudeBot`, `Applebot-Extended`), honest `llms.txt` positioning, and AI browser-agent readiness (Accessibility Tree, clean DOM, `UCP`).

---

## 2. Strengths & Weaknesses

### Strengths
- **Google primary source first:** Whenever community GEO/AEO advice conflicts with Google's official documentation, Google takes precedence for Google Search while non-Google AI engine practices are labeled clearly.
- **Minimal context footprint:** Unlike 30-skill / 20-subagent suites (`claude-seo`) or 30+ general marketing packs (`marketingskills`), it stays at `~266` lines of pure Markdown with on-demand references.
- **Prevents classic AI-audit mistakes:** Stops agents from falsely flagging JS-injected JSON-LD as missing via `curl`, conflating `GPTBot` with `OAI-SearchBot`, or pitching retired `FAQPage` rich results.
- **Built-in anti-spam discipline:** Keeps AI-assisted SEO pages and copy compliant with Google Search Essentials and spam policies.

### Weaknesses & Limits
- **No direct Search Console / CrUX API integration:** Real CTR, AI Overview impression share, and field CWV still come from Google Search Console (stated honestly in reports).
- **Not an off-page link-building / Ahrefs suite:** Focused on codebase, technical SEO, metadata, schema, `hreflang`, AI-search visibility, and content quality.

---

## 3. Security & Pre-Install Sanitization

- **Risk Level:** `Very Low` *(pure Markdown, no hooks, no persistent MCP/scripts, zero telemetry, zero personal paths or private project names)*
- **Verified checks:** `skillshare audit seo-geo-aeo` — **`0` findings (`✓ No issues found`)**; strict explicit-trigger description so it stays idle on normal coding tasks.
- **Cleaned up from previous local version:** Removed leftover app-specific strings from the earlier `SNLabat/SEO-GEO-AEO-Skill` adaptation, Google-contradicting `llms.txt`/chunking penalties, and retired `FAQPage`/`SpeakableSpecification` mandates.

---

## 4. Fit & Compatibility with Our Stack

- Zero overlap with [Hallmark v2](hallmark.md) and [impeccable](../ui-ux/impeccable.md): those govern visual design and UX, while `seo-geo-aeo` handles search indexing, metadata, schema, `hreflang`, and AI-search readiness.
- Safe to keep `Global (-g)` across all agent hosts for multilingual landing pages, web apps, and documentation sites.

---

## 5. When to Use & When to Skip

- **Use when:** Auditing a landing page or web app before launch; writing or fixing `metadata`, `canonical`, `hreflang`, `robots.txt`, `sitemap.xml`, and `JSON-LD`; checking AI-drafted copy against Google's anti-spam and non-commodity standards.
- **Skip when:** Working on internal auth-gated admin panels, native mobile apps, or everyday coding tasks unrelated to search.

---

## 6. Status & History

| Date | Action | Status | Notes (used, tested, sanitized) |
|---|---|---|---|
| 2026-12-21 | Rebuilt from scratch combining Google's official `ai-optimization-guide` + best patterns from `marketingskills` (`seo-audit`, `ai-seo`, `schema`) and `claude-seo` (`seo-geo`, `seo-technical`, `seo-agentic`), then published to the catalog | `✅ Using` | `skillshare audit`: `0` findings (`✓ No issues found`). Synced to `antigravity`, `antigravity-cli`, `claude`, and `codex`. Stripped legacy app strings and outdated GEO myths. |
