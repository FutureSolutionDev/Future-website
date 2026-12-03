# فحص SEO: futuresolutionsdev.com

التاريخ: 2026-12-03. النطاق: الموقع الحي + الكود. بحث الكلمات المفتاحية والمحتوى في `Plan/Seo-Keywords.md`.

## الخلاصة

الأساس التقني سليم: الصفحات بتترندر على السيرفر، وكل صفحة ليها title وdescription وcanonical وhreflang وJSON-LD، والـ sitemap والـ robots شغالين، وسكربت `seo-check` عدّى على `/ar`.
المشكلة الحقيقية مش في الكود. الموقع **مش ظاهر في أي index قدرنا نفحصه**، و**مفيش Analytics شغال**، و**العناوين مش مستهدفة أي كلمة بيدوّر عليها حد**، و**مفيش سلطة خارجية** (backlinks وdirectories). عشان كده مفيش ترتيب.

## 🔴 حرج

| # | المشكلة | الدليل | الإصلاح |
|---|---|---|---|
| 1 | الموقع غالبًا مش متفهرس | بحث `site:futuresolutionsdev.com` رجّع صفر نتائج. محرك البحث اللي استخدمناه مش Google، فلازم نتأكد من Search Console | Search Console: افتح Pages/Indexing، اعمل Submit للـ sitemap، واطلب Request Indexing لأهم 10 صفحات. نفس الكلام في Bing Webmaster |
| 2 | مفيش Google Analytics على الموقع الحي | `gtag` مش موجود في HTML صفحة `/ar`. القيمة `NEXT_PUBLIC_GA_ID` جاية من `vars` في الـ CI وهي فاضية | ضيف GA4 ID في GitHub → Settings → Variables، أو استخدم Cloudflare Web Analytics |
| 3 | العناوين مش مستهدفة كلمات | صفحة الخدمة عنوانها "تطوير المواقع \| Future Solutions Dev" من غير "شركة" ولا "مصر". مفيش عنوان فيه مدينة | عناوين جديدة لكل صفحة، موجودة في `Seo-Keywords.md` §3 |
| 4 | مفيش سلطة خارجية | المنافسين في النتائج directories زي Clutch وGoodFirms وDesignRush، والشركة مش مسجلة فيهم | Google Business Profile (القاهرة)، وClutch وGoodFirms وDesignRush، وروابط من مواقع العملاء ("تطوير Future Solutions") |
| 5 | المحتوى خفيف | من 450 لـ 850 كلمة في الصفحة، و9 مقالات بس في الـ blog | توسيع صفحات الخدمات لـ 1200 كلمة أو أكتر (عملية، تكلفة، FAQ، أعمال)، و10 مقالات أو landings من خطة المحتوى |

## 🟡 مهم

| # | المشكلة | الدليل | الإصلاح |
|---|---|---|---|
| 6 | `/` و`www` بيرجعوا 200 بنسخة مكررة من `/en` | `curl /` و`curl https://www.` الاتنين رجّعوا 200 بحجم 121149B، والـ canonical رايح لـ `/en` | 301 من `www` للـ apex، و301 من `/` للغة (Cloudflare Redirect Rule أو nginx) |
| 7 | الموقع Arabic-first لكن الافتراضي إنجليزي | `x-default` = en، والروابط القديمة (`/services`) بتعمل 301 لـ `/en/...` | قرار Sabry (2026-12-03): الافتراضي يفضل `/en`. نكتفي بـ 301 من `/` لـ `/en` |
| 8 | الـ LCP بطيء على الموبايل في الرئيسية | 6.3 ثانية على شبكة 1.6Mbps مع CPU ×4. عنصر الـ LCP هو صورة Master V، ومفيهاش `priority`/`fetchpriority` | `priority` لصورة الـ hero. وفيه 10 ملفات خطوط عاملة preload بتزاحم الصورة، فقلّل الأوزان أو خلّي Mono من غير preload |
| 9 | صورة المشاركة واحدة لأغلب الصفحات | `og:image` = `default.png` في الرئيسية والخدمات والأعمال وعن الشركة | صورة 1200×630 لكل خدمة وللرئيسية العربي |
| 10 | اسم البراند مش ثابت | العناوين فيها "Future Solutions" مرة و"Future Solutions Dev" مرة | اسم واحد في كل العناوين والـ schema |
| 11 | الـ schema ناقص للبيزنس المحلي | `Organization` بس، من غير `ProfessionalService`/`LocalBusiness` ولا عنوان كامل ولا geo ولا مواعيد ولا sameAs كافي (اتنين بس). الخدمات `areaServed: Worldwide` | `ProfessionalService` بعنوان وموقع خريطة وساعات عمل، وsameAs لـ GBP وClutch وGitHub. وareaServed يبقى EG وSA |
| 12 | `lastmod` = تاريخ الـ build لكل الصفحات | كل الـ URLs في الـ sitemap عليها 2026-11-25 | lastmod حقيقي من git لكل ملف بيانات، وإلا Google بيتجاهله |
| 13 | صياغة خليجية والسوق مصري | "الجوال" 3 مرات و"موبايل" مرة في `Seo/Ar.ts` | "موبايل" في العناوين، و"جوال" كـ secondary |
| 14 | تداخل كلمات (cannibalisation) | Home مع About، وNova مع Est8Core على كلمة CRM | تفصيل في `Seo-Keywords.md` §5 |

## ✅ اتفحص وسليم

robots.txt، والـ sitemap (62 URL كلها 200)، وhreflang بين en وar وx-default، وcanonical لكل صفحة، و`lang` و`dir`، وH1 واحد في كل صفحة، وكل الصور ليها alt، والمحتوى موجود من غير JavaScript، وصفحة 404 بترجع 404 فعلًا، وضغط Brotli، وTTFB حوالي 0.3 ثانية، وCLS أقل من 0.01، وGoogle verification موجود.

## مش متقاس

- Core Web Vitals الحقيقية: الـ PageSpeed API رجّع 429 (الحصة خلصت)، والـ Lighthouse المحلي اتمنع. القياس كان بـ Playwright مع throttling.
- Search Console: مش متاح لنا. أول خطوة بعد ما تفتحه: صدّر Queries وCoverage.
- الـ search volume: تقديري، مفيش أداة.

## ترتيب التنفيذ المقترح

1. **إنت (من غير كود، النهارده):** Search Console وBing، وSubmit sitemap، وRequest Indexing، وGA4 ID في GitHub vars، وGoogle Business Profile، وClutch وGoodFirms.
2. **PR 1 (تقني، صغير):** البنود 6 و8 و10 و11 و12، و7 لو قررت Arabic-first.
3. **PR 2 (on-page):** العناوين والوصف الجديدة لكل الصفحات (3 و13) وصور OG (9).
4. **PR 3+ (محتوى):** توسيع صفحات الخدمات، وأول 3 landings ومقالات: CRM عقاري، وتكلفة تطبيق موبايل في مصر 2026، وCRM لشركات الخدمات.

## حالة التنفيذ: PR التقني (2026-12-03)

| # | الحالة |
|---|---|
| 6 | `deploy/nginx.conf`: `/` بقى 301 لـ `/en`. الـ www→apex موجود في الملف من قبل، بس الموقع الحي لسه بيرجّع 200 على `www`، يعني السيرفر مش مطبّق الملف. **عند Sabry:** يطبّق الملف على السيرفر (`nginx -t && systemctl reload nginx`) أو يعمل Cloudflare Redirect Rule من `www` للـ apex |
| 8 | اتقفل من غير تغيير: الـ LCP على الموقع الحي بقى حوالي 1.2 ثانية على موبايل بطيء (كان 6.3)، لأن صورة الـ hero بقت `priority`. جرّبنا نشيل preload الخطوط فالـ LCP زاد 300ms، فرجعناه |
| 10 | الاسم بقى «Future Solutions Dev» في كل العناوين والأوصاف والمقالات (قرار Sabry). «Future Solutions» فاضل `alternateName` في الـ schema بس |
| 11 | اتأجل بقرار Sabry لحد ما يعمل Google Business Profile ويبعت العنوان والمواعيد |
| 12 | `lastmod` بقى تاريخ آخر commit لملفات كل صفحة (`src/Lib/GitDate.ts`)، والـ CI بقى بيعمل checkout للتاريخ كله (`fetch-depth: 0`) |

## حالة التنفيذ: PR الـ on-page (2026-12-03)

| # | الحالة |
|---|---|
| 3 | عناوين وأوصاف جديدة لـ 8 صفحات ثابتة بالعربي والإنجليزي، فيها الكلمة الأساسية والمكان (مصر/القاهرة)، وكلها 60 حرف أو أقل. وكل خدمة بقى ليها `MetaTitle` بكلمة بحث بدل اسم الخدمة بس. الأوصاف اتراجعت على الداتا، ومفيش رقم أو ادعاء جديد |
| 9 | صورة مشاركة عربي `public/og/default-ar.png` للصفحات العربي اللي مالهاش صورة خاصة. صفحات الخدمات والمشاريع والمنتجات عندها صور من قبل. `scripts/generate-og.mjs` بقى بيطلع الصورتين |
| 13 | «موبايل» بدل «جوال» في العناوين والأوصاف والكلمات العربي. واجهة الموقع زي ما هي |
| مش في الـ PR ده | عناوين المنتجات والمشاريع (شكلها «الاسم: التصنيف» كويس)، وأوصاف المنتجات اللي في الخطة فيها ادعاءات محتاجة تأكيد منك (ابدأ مجانًا، يعمل في السعودية) |
