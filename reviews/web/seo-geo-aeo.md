# `seo-geo-aeo` (Google rasmiy AI qo'llanmasiga mos yengil SEO, AI-Search va Agent tayyorligi skilli)

**🇺🇿 O'zbekcha** | [🇬🇧 English](../en/web/seo-geo-aeo.md) | [🇷🇺 Русский](../ru/web/seo-geo-aeo.md)

- **Manba:** [skills/seo-geo-aeo/SKILL.md](../../skills/seo-geo-aeo/SKILL.md)
- **Turkum:** `Web` *(Texnik SEO, Google AI Overviews / AI Mode, ChatGPT / Perplexity / Claude Search, JSON-LD, `hreflang`, AI-agent tayyorligi)*
- **Turi:** `Skill` *(`SKILL.md` + `3` ta kerak paytda ochiladigan `references/` fayl, jami `~266` qator, tashqi paketsiz)*
- **Sifat bahosi:** **9.0 / 10**
- **Ishda kerak bo'lishi:** **5.5 / 10**
- **Tavsiya etilgan ko'lam:** `Global (-g)`
- **Ishlatilayotgan sana:** `2026-12-21` dan
- **Joriy holati:** `✅ Ishlatyapman` *(barcha global agent muhitlariga ulangan, `skillshare audit` — `0` ogohlantirish)*

---

## 1. Nima va qanday ishlaydi?

> [!IMPORTANT]
> **Oddiy tilda (Asosiy vazifasi va foydasi):** Internetdagi ko'p "AI SEO / GEO" skillari hali ham Google e'tiborsiz qoldiradigan miflarni (`llms.txt` majburiyligi, matnni sun'iy bo'laklash, eskirgan `FAQPage` rich results) talab qiladi yoki 30 ta sub-skill bilan kontekstni shishirib yuboradi. `seo-geo-aeo` esa bitta ixcham skill ichida Google'ning rasmiy *AI Optimization Guide* hujjatini, texnik SEO qat'iy priority tartibini, AI-spam (*Scaled Content Abuse*) himoyasini va AI botlar (`OAI-SearchBot` vs `GPTBot`, `Googlebot` vs `Google-Extended`) farqini jamlaydi.

Skill **Reference Routing** (faqat kerakli faylni ochish) tamoyilida 4 fayldan iborat:

1. **`SKILL.md` (~92 qator) — asosiy ish tartibi:**
   - **4 rejim:** `Quick Audit`, `Full Audit`, `Fix / Implement`, `Content / Copy Review`.
   - **7 bosqichli qat'iy priority tartibi:** avval crawl/index/robots muammolari -> SSR/JS rendering va Core Web Vitals (`LCP/INP/CLS`) -> canonical/`hreflang` -> on-page va semantik HTML -> non-commodity kontent -> aniq JSON-LD -> AI botlar.
   - **AI-spam qizil chiziqlari:** ommaviy shablonli sahifalar (*Scaled Content Abuse*), umumiy qayta yozilgan matnlar, soxta reyting/statistika va sun'iy chunking'ni bloklaydi.
   - **Ixtiyoriy chuqur CLI:** doimiy yuk qo'shmasdan, jonli URL'da chuqur tekshiruv kerak bo'lganda vaqtinchalik `npx @seomator/seo-audit <url>` ni ishlatishni biladi.
2. **`references/google-ai-and-content.md` (~64 qator):** Google'ning rasmiy `ai-optimization-guide` qoidalari (`RAG`, `query fan-out`, Search Console *Search generative AI* nazorati), Google vs boshqa AI'lar miflar jadvali, `Who / How / Why` testi, Merchant Center AI rasm/matn belgilari va Search Console Generative AI / Insights hisobotlari.
3. **`references/technical-and-schema.md` (~57 qator):** `curl` JS'da chiqadigan JSON-LD ni ko'rmay qolish tuzog'i, Core Web Vitals chegaralari, bidirectional `hreflang`, hamda yopilgan Google rich-result yangilanishlari (`FAQPage` 2026-05-07 da, `HowTo` 2023-yilda, `SearchAction` 2024-yilda yopilgan).
4. **`references/ai-crawlers-and-agents.md` (~54 qator):** Qidiruv/iqtibos botlari (`Googlebot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Applebot`) bilan model-o'qitish botlari (`Google-Extended`, `GPTBot`, `ClaudeBot`, `Applebot-Extended`) aniq ajratilgan jadval, `llms.txt` bo'yicha halol qoida hamda AI brauzer agentlari uchun Accessibility Tree va `UCP` tekshiruvi.

---

## 2. Qanchalik yaxshi va qanchalik yomon?

### Kuchli tomonlari
- **Google rasmiy hujjati ustun:** Jamiyatdagi GEO/AEO miflari Google qoidasiga zid kelsa, Google ustun turadi; ChatGPT/Perplexity/Claude farqlari alohida ajratib ko'rsatiladi.
- **Kontekstga juda tejamkor:** 30 skill + 20 subagentlik `claude-seo` yoki 30+ marketing skillli `marketingskills` dan farqli o'laroq, jami `~266` qator sof Markdown va faqat kerak paytda ochiladigan 3 ta reference fayl.
- **Real xatolarning oldini oladi:** `curl` orqali SPA/CMS'dagi JS-schemani "yo'q" deb xato chiqarish, `GPTBot` bloklanganiga qarab "ChatGPT Search ko'rmaydi" deb adashish yoki yopilgan `FAQPage` rich-result va'da qilish xatolarini to'xtatadi.
- **Anti-spam himoyasi:** AI yordamida landing yoki blog yozilganda Google'ning *Scaled Content Abuse* sanksiyasiga tushib qolmaslik uchun qat'iy chegaralar qo'yilgan.

### Zaif tomonlari va chegaralari
- **Jonli Search Console / CrUX API'ga o'zi ulanmaydi:** Haqiqiy CTR, AI Overview ko'rsatilish ulushi va CrUX ko'rsatkichlari baribir Google Search Console'dan olinadi (bu cheklov hisobotda ochiq aytiladi).
- **Katta enterprise link-building / Ahrefs tahlili emas:** Sayt kodi, texnik SEO, metadata, schema, `hreflang`, AI-search va kontent sifatiga qaratilgan.

---

## 3. Xavfsizlik va O'rnatishdan oldin tozalash (Sanitarizatsiya)

- **Xavf darajasi:** `Juda past` *(sof Markdown fayllar, hook yo'q, doimiy MCP/skript yo'q, telemetriya yo'q, shaxsiy yo'l yoki loyiha nomi yo'q)*
- **Tekshirilgan nuqtalar:** `skillshare audit seo-geo-aeo` — **`0` ta ogohlantirish (`✓ No issues found`)**; faqat aniq SEO/AI-search so'rovlarida ishga tushuvchi qat'iy trigger tavsifi.
- **Eski versiyadan tozalangan qismlar:** Avvalgi `SNLabat/SEO-GEO-AEO-Skill` moslashuvida qolib ketgan eski loyiha matnlari, Google'ga zid `llms.txt`/chunking jarimalari va eskirgan `FAQPage`/`SpeakableSpecification` majburiyligi to'liq olib tashlandi.

---

## 4. Bizga qanchalik kerak va mavjud vositalar bilan mosligi

- [Hallmark v2](hallmark.md) va [impeccable](../ui-ux/impeccable.md) bilan to'qnashmaydi: ular dizayn va UX'ga javob beradi, `seo-geo-aeo` esa qidiruv, indeksatsiya, schema, `hreflang` va AI-search ko'rinishini tekshiradi va tuzatadi.
- Ko'p tilli landing sahifalar, veb-ilovalar va dokumentatsiya saytlari uchun `Global (-g)` holatda `0` noqulaylik bilan turadi.

---

## 5. Qaysi yo'nalish va vazifalarda foydali?

- **Qachon ishlatish kerak:** Landing page yoki web-app relizidan oldin SEO/AI-search auditi; `metadata`, `canonical`, `hreflang`, `robots.txt`, `sitemap.xml` va `JSON-LD` yozish yoki tuzatish; AI bilan yozilgan sahifa matnini Google spam va non-commodity mezonida tekshirish.
- **Qachon ishlatmaslik kerak:** Ichki yopiq admin panellar, faqat mobil (native) ilovalar yoki SEO aloqasi bo'lmagan kundalik dasturlash vazifalarida.

---

## 6. Holat va Qilingan ishlar tarixi

| Sana | Amal | Holat | Izoh (ishlatildimi, qayerda sinab ko'rildi, nima tozalandi) |
|---|---|---|---|
| 2026-12-21 | Google rasmiy `ai-optimization-guide` + `marketingskills` (`seo-audit`, `ai-seo`, `schema`) + `claude-seo` (`seo-geo`, `seo-technical`, `seo-agentic`) asosida noldan qayta yozildi va ommaviy katalogga chiqarildi | `✅ Ishlatyapman` | `skillshare audit`: `0` ogohlantirish (`✓ No issues found`). `antigravity`, `antigravity-cli`, `claude`, `codex` ga sinxronlandi. Eski lug'at ilovasi izlari va Google'ga zid GEO miflari tozalandi. |
