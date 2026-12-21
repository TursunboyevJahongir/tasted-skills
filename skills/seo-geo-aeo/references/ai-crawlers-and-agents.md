# AI Crawlers, `llms.txt` & AI-Agent Readiness

---

## 1. AI Crawler Matrix (`robots.txt`)

**Critical rule:** Never conflate **search/citability bots** with **model-training bots**. Only make a claim backed by the exact user-agent that governs it.

| Crawler | Owner | Role | Obeys `robots.txt`? |
|---|---|---|---|
| `Googlebot` | Google | **Google Search, AI Overviews & AI Mode index** | Yes |
| `Google-Extended` | Google | **Gemini/Vertex & gen-AI model training/grounding** (does NOT affect Google Search / AI Overviews inclusion) | Yes |
| `OAI-SearchBot` | OpenAI | **ChatGPT Search citability** | Yes |
| `GPTBot` | OpenAI | **OpenAI model training only** (NOT ChatGPT Search) | Yes |
| `ChatGPT-User` | OpenAI | Live user-triggered ChatGPT browsing | May not apply |
| `Claude-SearchBot` | Anthropic | **Claude search citability** | Yes |
| `ClaudeBot` | Anthropic | **Anthropic model training only** (NOT Claude search) | Yes |
| `Claude-User` | Anthropic | Live user-triggered Claude browsing | Yes |
| `PerplexityBot` | Perplexity | **Perplexity AI search** (not foundation-model training) | Yes |
| `Perplexity-User` | Perplexity | Live user-triggered fetches | Generally ignores |
| `Applebot` | Apple | Siri, Spotlight & Safari search | Yes |
| `Applebot-Extended` | Apple | **Apple Intelligence training opt-out only** (does NOT block Safari/Siri/Spotlight) | Yes |
| `Google-Agent` / `Google-GeminiNotebook` | Google | User-triggered agent / Notebook fetches | No (user-triggered) |
| `CCBot` / `Bytespider` | Common Crawl / ByteDance | Training / external datasets | Yes |

### Claim Verification Rules
- **"Eligible for Google Search / AI Overviews"** -> Check `Googlebot` (NOT `Google-Extended`).
- **"Citable in ChatGPT Search"** -> Check `OAI-SearchBot` (NOT `GPTBot`).
- **"Citable in Claude Search"** -> Check `Claude-SearchBot` (NOT `ClaudeBot`).
- **"Discoverable in Apple Search"** -> Check `Applebot` (NOT `Applebot-Extended`).

**Default policy recommendation (unless user specifies licensing restrictions):**
- **Allow** search/citability bots: `Googlebot`, `Bingbot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Applebot`.
- **Training bots** (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`): decide based on the owner's content-licensing preference — blocking them does **not** remove the site from search/AI answers.
- **User-triggered fetchers** that ignore `robots.txt` require server-side auth/controls if content must stay private.

---

## 2. Honest Positioning on `llms.txt`

- **Google Search ignores `llms.txt` and `llms-full.txt`** (confirmed in Google's AI Optimization Guide). Never deduct SEO score for missing `llms.txt` on Google-focused audits.
- Creating a clean, lightweight `/llms.txt` is **optional and harmless** if the site serves developers, docs, or tools consumed by LLM assistants/scrapers — keep it factual, concise, and synced with real canonical URLs.

---

## 3. AI-Agent Readiness (Browser Agents & Protocols)

Google's AI Optimization Guide highlights autonomous **AI browser agents** acting on behalf of users (comparing specs, filling forms, booking, checkout). Agents read pages via **screenshots/vision**, **DOM**, and the **browser Accessibility Tree**.

Checklist for agent-friendly sites:
1. **Clean Accessibility Tree:** Real semantic controls (`<button>`, `<a href>`, `<label for>`, `<input>` with clear `name`/`aria-label`), no clickable `<div>` soup without roles/labels.
2. **Predictable Navigation & State:** Clear URLs for states/products/filters, deterministic forms with visible validation messages, stable DOM structure without hidden traps or interstitial popups blocking core content.
3. **WAF / Bot-Firewall Sanity:** Ensure aggressive CDN/WAF rules do not falsely block legitimate search crawlers (`OAI-SearchBot`, `PerplexityBot`, `Googlebot`) or return empty challenge pages to crawlers.
4. **Emerging Commerce / Agent Protocols (when relevant to business):** Track **UCP (Universal Commerce Protocol)** for commerce checkout/catalog flows in AI Mode and structured machine-readable feeds (Merchant Center) rather than chasing speculative hacks.
