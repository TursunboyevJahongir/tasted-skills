# `expo-ota` (Expo / React Native ilovalarga OTA yangilanish: OTA mi yoki store build mi)

**🇺🇿 O'zbekcha** | [🇬🇧 English](../en/mobile/expo-ota.md) | [🇷🇺 Русский](../ru/mobile/expo-ota.md)

- **Manba:** [skills/expo-ota/SKILL.md](../../skills/expo-ota/SKILL.md)
- **Turkum:** `Mobile` *(Expo / React Native, EAS Update, `expo-updates`)*
- **Turi:** `Skill` *(`SKILL.md` + `references/setup.md` + bitta Node skripti `scripts/ota.mjs`, tashqi paketsiz)*
- **Sifat bahosi:** **8.5 / 10**
- **Ishda kerak bo'lishi:** **4.0 / 10**
- **Tavsiya etilgan ko'lam:** `Global (-g)`
- **Ishlatilayotgan sana:** `2026-12-12` dan
- **Joriy holati:** `✅ Ishlatyapman` *(bitta production Expo ilovada sozlangan va sinalgan; barcha global agent muhitlariga ulangan)*

---

## 1. Nima va qanday ishlaydi?

> [!IMPORTANT]
> **Oddiy tilda (Asosiy vazifasi va foydasi):** Ilovada kichik xato topilsa, uni App Store / Google Play review'sini kutmasdan (bir necha kun) foydalanuvchilarga bir necha daqiqada yetkazish mumkin — lekin faqat o'zgarish JavaScript/rasm qismida bo'lsa. Native kod o'zgargan bo'lsa, OTA ilovani buzadi. `expo-ota` bu qarorni AI'ning taxminiga qoldirmaydi: native loyihaning fingerprint (hash)'ini oxirgi store build bilan solishtirib, `OTA` yoki `FULL BUILD` deb aniq javob beradi, chiqarish va orqaga qaytarishni xavfsiz buyruqlar bilan bajaradi va har bir qadamda egasining ruxsatini so'raydi.

Skill 3 qismdan iborat:

1. **`SKILL.md` (~85 qator) — ish tartibi:**
   - **Qaror:** `npm run ota:check` → `VERDICT: OTA | FULL BUILD | MIXED`. Store build yozilmagan bo'lsa — har doim `FULL BUILD` (hali hech kim OTA qabul qila olmaydi).
   - **Chiqarish:** commit qilingan fix, toza working tree, testlar, OTA'ga faqat bugfix/matn/kichik UI (yangi funksiya, to'lov va ruxsat oqimlari store review'dan o'tadi — Apple 2.5.2), so'ng **egasidan aniq "ha"** va `ota:publish` (kerak bo'lsa `--rollout 10`).
   - **Orqaga qaytarish:** oldingi update'ni qayta chiqarish (`--group`) yoki store build ichidagi bundle'ga qaytish (`--embedded`).
   - **Har store build'dan keyin:** `ota:record -- <platform> --artifact <.aab|.ipa|.xcarchive>`.
2. **`references/setup.md` — bir martalik sozlash:** `expo-updates`, `runtimeVersion: { policy: "fingerprint" }`, EAS loyiha va channel, bare loyihada `configuration:syncnative` (`expo prebuild`'siz), Release build'dagi runtime'ni tekshirish va egasiga aytilishi kerak bo'lgan cheklovlar (code signing faqat pullik planda, MAU limiti).
3. **`scripts/ota.mjs` (~400 qator) — deterministik qism:**
   - `check`: joriy fingerprint vs `ota/store-builds.json`; o'zgargan native fayllarni `git` orqali nomma-nom ko'rsatadi (commit qilinmagan va yangi fayllar ham), OTA bo'lsa update ichiga tushadigan commit'larni chiqaradi.
   - `record --artifact`: tayyor AAB/IPA/arxiv ichidagi runtime'ni o'qib, joriy kod bilan solishtiradi — mos kelmasa yozmaydi.
   - `publish`: qayta tekshiradi va quyidagilarda **rad etadi**: toza bo'lmagan tree, native o'zgarish, `EXPO_PUBLIC_*` qiymatlari store build'nikidan farq qilsa (faqat hash saqlanadi) yoki `http://` / `localhost` / staging manzilga qarasa.
   - `status`, `rollback`; `eas-cli` versiyasi qotirilgan (`28.2.0`), channel ilova konfiguratsiyasidan olinadi (`OTA_CHANNEL` bilan almashtirsa bo'ladi).

---

## 2. Qanchalik yaxshi va qanchalik yomon?

### Kuchli tomonlari
- **Qaror taxmin emas, hisob:** OTA vs store build `@expo/fingerprint` hash'i bilan aniqlanadi — "bu o'zgarish native emasdek" degan xato imkonsiz.
- **Xatoni oldindan tutadi:** commit qilinmagan fayl update ichiga ketib qolishi, lokal `.env` (`localhost` API) bilan production'ga chiqarish va noto'g'ri build'ni baseline qilib yozish — uchchalasi ham skript darajasida bloklanadi.
- **Bare va CNG (managed) ikkalasida ishlaydi:** versiya/build raqamini native fayllardan yoki `app.json`'dan oladi; ilova papkasini o'zi topadi.
- **Hotfix qoidasi aniq:** relizlar orasidagi tezkor bugfix OTA bilan, native o'zgarish store bilan — va buni AI har safar o'zi tekshiradi.

### Zaif tomonlari va xarajati
- **Faqat EAS Update uchun:** boshqa OTA servislari (self-hosted `expo-updates` server, CodePush o'rinbosarlari) qo'llab-quvvatlanmaydi.
- **Birinchi OTA faqat keyingi store build'dan keyin:** setup'dan oldingi build'lar update qabul qilmaydi — bu cheklov Expo'niki.
- **Bare loyihada har versiya oshirilishi runtime'ni o'zgartiradi:** OTA faqat bitta store build foydalanuvchilariga yetadi; eski build uchun fix uning `release/*` commit'idan chiqariladi.
- **Store build'ning o'zini yig'maydi:** AAB/arxiv yig'ish, imzolash va yuklash loyihaning o'z reliz jarayoniga qoladi.

---

## 3. Xavfsizlik va O'rnatishdan oldin tozalash (Sanitarizatsiya)

- **Xavf darajasi:** `Past` *(hook yo'q, telemetriya yo'q; skript faqat `git`, `unzip` va `npx eas-cli@28.2.0` chaqiradi; tarmoqqa faqat EAS buyruqlari chiqadi va ular egasining ruxsatidan keyin ishlaydi)*
- **Tekshirilgan nuqtalar:** frontmatter va trigger'lar, barcha buyruqlar, `skillshare audit` (`MEDIUM 10/100`, CRITICAL yo'q — `interpreter` buyruqlari sababli), env qiymatlari faqat `sha256` hash ko'rinishida saqlanishi.
- **Ommaviy katalogga chiqarishdan oldin qilingan sanitarizatsiya:**
  1. Loyiha nomi, Expo loyiha ID'si, Apple jamoa ID'lari va shaxsiy yo'llar olib tashlandi.
  2. Loyihaga xos qoidalar umumiy sozlamalarga aylantirildi: channel (`OTA_CHANNEL` / ilova konfiguratsiyasi), env istisnolari (`OTA_ENV_IGNORE`), ilova papkasini avtomatik topish, iOS loyiha nomini avtomatik aniqlash.
  3. `license: MIT` qo'shildi; ilovaning o'z OTA qoidalari bo'lsa, ular ustun turishi yozildi.

---

## 4. Bizga qanchalik kerak va mavjud vositalar bilan mosligi

- Mavjud skill'lar bilan ustma-ust tushmaydi: [animate-expo](animate-expo.md) — animatsiya, [agent-device](agent-device.md) — qurilmada test, `expo-ota` — reliz/yangilanish qatlami.
- OTA'dan oldin fix'ni simulyator yoki telefonda [agent-device](agent-device.md) bilan tekshirish tavsiya etiladi.
- Loyihada o'zining batafsilroq OTA skill'i bo'lsa (masalan, `.claude/skills/` ichida), o'shanisi ustun turadi — trigger to'qnashuvi shunday yechiladi.

---

## 5. Qaysi yo'nalish va vazifalarda foydali?

- **Qachon ishlatish kerak:** Expo / React Native ilovaga OTA qo'shishda; "bu fix OTA bilan chiqadimi yoki store kerakmi?" degan savolda; relizlar orasidagi tezkor hotfix'da; yomon OTA'ni orqaga qaytarishda; har store build'dan keyin uning runtime'ini yozib qo'yishda.
- **Qachon ishlatmaslik kerak:** Sof native (Swift/Kotlin) ilovalarda, Expo'siz oddiy React Native'da, yoki EAS Update o'rniga boshqa OTA servis ishlatilganda.

---

## 6. Holat va Qilingan ishlar tarixi

| Sana | Amal | Holat | Izoh (ishlatildimi, qayerda sinab ko'rildi, nima tozalandi) |
|---|---|---|---|
| 2026-12-12 | Production Expo ilovada (bare, Expo SDK 57) sozlash va sinash, keyin umumiy skill sifatida nashr | `✅ Ishlatyapman` | iOS va Android Release build ichidagi runtime `ota:check` bilan bir xil chiqdi; Release simulator build EAS'dan `NoUpdateAvailable` oldi. Skript nusxada bare va CNG holatda sinaldi: `check`, `record --artifact` (mos/mos emas), env rad etish, `publish`/`status`/`rollback` argumentlari. `skillshare audit`: `MEDIUM 10/100`. Shaxsiy ID va nomlar olib tashlandi. |
