# `ui-microinteractions` (Taktil UI mikro-animatsiyalar va Native sezgi)

**🇺🇿 O'zbekcha** | [🇬🇧 English](../en/ui-ux/ui-microinteractions.md) | [🇷🇺 Русский](../ru/ui-ux/ui-microinteractions.md)

- **Manba:** [skills/ui-microinteractions/SKILL.md](../../skills/ui-microinteractions/SKILL.md)
- **Turkum:** `UI/UX` *(Web va React Native / Expo uchun taktil mikro-animatsiyalar, native mobil hissi hamda menu/settings sayqali)*
- **Turi:** `Skill` *(bitta ixcham `SKILL.md` fayl — ~70 qator, `0` skript, `0` tashqi bog'liqlik)*
- **Sifat bahosi:** **9.0 / 10**
- **Ishda kerak bo'lishi:** **8.0 / 10**
- **Tavsiya etilgan ko'lam:** `Global (-g)`
- **Ishlatilayotgan sana:** `2026-12-10` dan
- **Joriy holati:** `✅ Ishlatyapman` *(barcha global agent muhitlariga ulangan va ommaviy nashr uchun sanitarizatsiya qilingan)*

---

## 1. Nima va qanday ishlaydi?

> [!IMPORTANT]
> **Oddiy tilda (Asosiy vazifasi va foydasi):** Bir xil dizayn va bir xil ranglar bilan ham interfeys yo "keskin va jonsiz", yo "native va silliq" tuyulishi mumkin. `ui-microinteractions` Web hamda Expo / React Native ekranlariga barmoq tekkan zahoti reaksiya beradigan tugmalar, sirpanuvchi tab pill'lari, sakramaydigan raqam hisoblagichlari (`tabular-nums`), gesture-tracked swipe-back, detent bottom sheet, tiered haptics va toza menu/settings sayqalini olib kiradi — ortiqcha og'ir hisobot shablonlarisiz va mavjud dizayn/animatsiya skillari bilan urishmasdan.

Skill `70` qatorlik yagona `SKILL.md` faylidan iborat bo'lib, **4 ta asosiy tayanch** atrofida ishlaydi:

1. **8 ta majburiy qoida (`Non-Negotiable Rules`):**
   - **Darhol teginish reaksiyasi (`Instant Touch-Down`):** Element barmoq yoki kursor qo'yilgan lahzada (`onPressIn` / `:active`) javob berishi shart, qo'yib yuborilguncha kutilmaydi.
   - **Native-First primitivlar:** Mobilda maxsus JS imitatsiyalar o'rniga native stack o'tishlari, `NativeTabs` va `formSheet` detent sheet'lari ustuvor.
   - **Desktop Pointer Gate:** `05 Magnetic buttons`, `06 Mouse spotlight`, `08 Hover-expanding buttons` va `15 Safe triangle` kabi effektlar vebda faqat `@media (hover: hover) and (pointer: fine)` ostida yoziladi va touch-only mobilda umuman ishlatilmaydi.
   - **Faqat GPU-xavfsiz xossalar:** `transform` va `opacity` animatsiya qilinadi (layout uchun faqat bolalarsiz `position: absolute` indikator yoki FLIP / Reanimated `LinearTransition`). `elevation`, `box-shadow` blur yoki Android `BlurView` intensivligini kadr-ba-kadr animatsiya qilish taqiqlangan.
   - **Uziluvchanlik (`Interruptible by Default`):** Tez-tez ketma-ket bosilganda yoki jest yarim yo'lda qaytarilganda animatsiya joriy holatdan silliq qayta yo'naltiriladi (`withSpring` + `cancelAnimation` / CSS transition).
   - **Reduced Motion majburiy:** Web'da `@media (prefers-reduced-motion: reduce)`, RN/Expo'da `useReducedMotion()` darhol ulanadi — siljish/masshtab o'chiriladi, lekin aniq rang, chegara va focus signali saqlanadi.
   - **Raqam sakramasligi (`Zero Digit Jitter`):** Har qanday jonli hisoblagichda `font-variant-numeric: tabular-nums` (web) yoki `fontVariant: ['tabular-nums']` (RN) majburiy.
   - **Chastota intizomi (`Frequency Discipline`):** Kuniga `100+` marta takrorlanadigan amallar (`<= 150ms` yoki bir zumda) sezilmas darajada yengil saqlanadi; yonma-yon bottom/top tablar orasida hech qachon siljuvchi ekran transition'i qo'yilmaydi.
2. **15 ta harakat mikro-interaksiyasi katalogi (`Pattern Catalog`):**
   - Tugma press (`0.96` spring), sirpanuvchi tab/segment pill (`layoutId` / `translateX` + `width`), `tabular-nums` raqam hisoblagichi, kengayuvchi karta/akkordeon (`0fr -> 1fr` / `LinearTransition.springify()`), desktop-only magnit tugma va spotlight, ikonka morfi (`+/-45deg`, chevron `0deg <-> 180deg`), hover'da kengayuvchi `+` action pill, yo'nalishli slide (`Next`/`Back`), animatsiyali saralash/filtrlash, drag-and-drop siljishi, uziluvchan qayta nishonlash, Undo/Restore animatsiyasi, trigger nuqtasidan ochiluvchi menu/popover (`transform-origin`) va diagonal sichqoncha harakati uchun desktop `Safe triangle`.
3. **Native Mobil hissi va Menu/Settings sayqali:**
   - **Mobil baza:** Barmoqni yarim yo'lgacha ergashtiruvchi gesture-tracked swipe-back, aktiv tab yoki status bar bosilganda tepaga silliq qaytish (`scrollsToTop`), yarim balandlikdan tortib ochiladigan detent bottom sheet, vazifaning og'irligiga mos tiered haptics (`selectionAsync`, `impactAsync`, `notificationAsync`), hamda to'g'ri `keyboardType` + `>= 16px` zero-zoom veb inputlar.
   - **Menu va Settings:** Konsentrik burchaklar (`innerRadius = outerRadius - paddingGap`), bir xil qator balandligi (`>= 36px` desktop, `>= 44px` touch), yagona ikonka oilasi, sub-ekran (`>`) o'rniga inline Switch toggle, yuqorida profil kartasi bilan guruhlangan Settings kartalari va pastda ajratilgan destructive amallar (`Delete` / `Log out`).
4. **Tekshiruv ro'yxati (`Verification Checklist`):**
   - **5 ta Native test (Mobil):** (1) yarim yo'lgacha swipe-back, (2) aktiv tab / status bar -> tepaga scroll, (3) yarim tortilgan sheet -> jank'siz joylashish, (4) text input -> to'g'ri klaviatura va `0` zoom, (5) tugmani bosib turish -> qo'yib yuborganda emas, barmoq tekkanda reaksiya.
   - Qo'shimcha ravishda tezkor ketma-ket bosish (`12`), `:focus-visible` (`08`), pointer-only media query (`05`, `06`, `15`) va OS Reduced Motion real qurilma/simulyatorda tekshiriladi.

---

## 2. Qanchalik yaxshi va qanchalik yomon?

### Kuchli tomonlari
- **Ixcham va yengil kontekst:** Atigi ~70 qator bitta `SKILL.md` — `0` skript, `0` qo'shimcha fayl va bir necha yuz qatorlik shablon jadvallarisiz aniq injenerlik qoidalari.
- **Web + Expo / React Native qamrovi:** Har bir pattern uchun ham Web (CSS / FLIP / Motion), ham RN/Expo (Reanimated / `LinearTransition` / native primitives) mexanikasini yonma-yon beradi.
- **Mavjud stek bilan aniq chegara:** `impeccable`, `animate-expo`, `mobile-native` va `shared-element-transitions` vakolatlarini boshidayoq ajratib qo'yadi.
- **Amaliy QA mezonlari:** "Chiroyli ko'rinsin" kabi mavhum maslahat o'rniga 5 ta aniq mobil native testi va Reduced Motion tekshiruvini shart qilib qo'yadi.

### Zaif tomonlari va xarajati
- **Vizual poydevor o'rnini bosmaydi:** Agar rang, tipografiya yoki bo'shliq iyerarxiyasi buzilgan bo'lsa, avval [impeccable](impeccable.md) bilan tuzatish shart — mikro-animatsiya yomon joylashuvni berkitmaydi.
- **Admin panellarda me'yor kerak:** Tezkor ma'muriy panellarda `05 Magnetic buttons` va `06 Mouse spotlight` kabi bezak effektlarini o'chirib, o'tishlarni deyarli bir zumda (`near-instant`) qoldirish talab etiladi.

---

## 3. Xavfsizlik va O'rnatishdan oldin tozalash (Sanitarizatsiya)

- **Xavf darajasi:** `Past` *(faqat toza Markdown qo'llanma; `0` skript, `0` hook, `0` tarmoq murojaati, `0` telemetriya)*
- **Tekshirilgan nuqtalar:** `SKILL.md` frontmatter, barcha bo'limlar, havolalar va `skillshare audit` natijasi (`No issues found`, `0` ogohlantirish).
- **Ommaviy katalogga chiqarishdan oldin qilingan sanitarizatsiya:**
  1. Frontmatter'ga `license: MIT` qo'shildi.
  2. Ichki loyiha nomi eslatilgan misol umumiy shaklga keltirildi (`Admin panels:` — hech qanday xususiy loyiha nomi qoldirilmadi).

---

## 4. Bizga qanchalik kerak va mavjud vositalar bilan mosligi

Mavjud UI/Mobile skillarimiz o'rtasidagi **o'zaro bog'lanish va aniq mas'uliyat taqsimoti** tufayli bo'shliqni mukammal to'ldiradi:

| Skill | Mas'uliyat sohasi | `ui-microinteractions` bilan munosabati |
|---|---|---|
| [**impeccable**](impeccable.md) | Vizual dizayn, iyerarxiya, rang, tipografiya, kontrast | Dizayn poydevorini quradi; `ui-microinteractions` shu poydevorga taktil reaksiya, menu/settings sayqali va 15 ta mikro-patternni qo'shadi |
| [**animate-expo**](../mobile/animate-expo.md) | Expo / React Native `Reanimated` worklet va spring fizikasi | RN/Expo runtime va kadr tezligi qoidalarini belgilaydi; `ui-microinteractions` unga bo'ysunadi |
| [**mobile-native**](../mobile/mobile-native.md) | Mobil veb / PWA CSS va viewport (`dvh`, `safe-area`, `16px`) | Telefon brauzeri asosini beradi; `ui-microinteractions` esa o'zaro teginish va desktop/touch ajratish qoidalarini to'ldiradi |
| `shared-element-transitions` | Kartadan detal ekranga hero / container transformatsiyasi | Ekranlararo qahramon o'tishlarini boshqaradi; `ui-microinteractions` komponent ichidagi mikro-harakatlarga javob beradi |

**Nega avval rad etilgan [animate](animate.md) va [make-interfaces-feel-better](make-interfaces-feel-better.md) o'rniga aynan shu ishlaydi?**
- `animate` skilli `impeccable` bilan auto-trigger to'qnashuvi berardi va faqat Web bilan cheklangan edi.
- `make-interfaces-feel-better` esa `6` faylli og'ir to'plam bo'lib, ham `impeccable` ni dublikat qilardi, ham yakunda 4 jadvalli uzun hisobot yozishni majburlardi (`ponytail` ga zid).
- `ui-microinteractions` esa bitta ixcham faylda Web + Expo/RN taktil qoidalarini birlashtiradi va boshqa skillar hududiga kirmaydi.

---

## 5. Qaysi yo'nalish va vazifalarda foydali?

- **Qachon ishlatish kerak:** Tugmalar, segment tablar, accordion/kartalar, popover/kontekst menyular, Settings ekranlari, ro'yxat saralash/o'chirish (Undo), bottom sheet va native mobil jestlarni silliq, jonli va taktil qilishda (Web va Expo/React Native).
- **Qachon ishlatmaslik kerak:** Layout yoki vizual iyerarxiya hali xom bo'lsa (avval [impeccable](impeccable.md)) yoki tezkor admin panellarga bezakli kursorga bog'liq effektlar (`05`, `06`) qo'shishga urinilganda.

---

## 6. Holat va Qilingan ishlar tarixi

| Sana | Amal | Holat | Izoh (ishlatildimi, qayerda sinab ko'rildi, nima tozalandi) |
|---|---|---|---|
| 2026-12-10 | `SKILL.md` auditi, `skillshare audit` (`0` xato) va ommaviy katalogga sanitarizatsiya bilan qo'shish | `✅ Ishlatyapman` | Ichki admin panel misoli umumlashtirildi, `license: MIT` qo'shildi, `skills/ui-microinteractions/SKILL.md` sifatida chop etildi va `uz`/`en`/`ru` kataloglarga kiritildi. |
