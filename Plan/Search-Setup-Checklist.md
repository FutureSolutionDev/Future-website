# Checklist: nginx وCloudflare وSearch Console وBing وGA4 وGoogle Business

> اتكتب 2026-12-03 بعد ما PR #31 اتدمج. كل البنود دي محتاجة تتعمل منك على السيرفر أو في الحسابات، ومفيش منها حاجة تتعمل من الكود.

## الحالة الحالية (اتقاست على الموقع الـ live النهارده)

| الفحص | المفروض يكون | الموجود حاليًا | الحكم |
|---|---|---|---|
| `/` | 301 لـ `/en` | 200 | ❌ nginx الجديد مش متطبق |
| `/en.html` | 301 لـ `/en` | 200 | ❌ نفس الصفحة ليها رابطين |
| `/404` | 404 | 200 | ❌ soft 404 |
| `www.futuresolutionsdev.com/en` | 301 لـ non-www | 200 | ❌ نسخة مكررة من الموقع |
| `/en.txt` | فيه `X-Robots-Tag: noindex` | مفيش | ❌ ملفات RSC ممكن تتأرشف |
| `/en/` و`/services` | 301 | 301 | ✅ |
| meta تحقق Google وBing | موجودة | موجودة | ✅ |
| GA4 | الـ tag موجود | مش موجود | ❌ `NEXT_PUBLIC_GA_ID` فاضي |
| Email Obfuscation في Cloudflare | مقفول | شغال (`email-protection#...`) | ❌ |
| المقالات الأربعة الجديدة | 200 وموجودة في الـ sitemap | 200 وموجودة | ✅ |
| IndexNow في آخر build | نجح | نجح | ✅ |

## الترتيب والوقت

| # | الخطوة | الوقت | ليه بالترتيب ده |
|---|---|---|---|
| 1 | Cloudflare | 5 دقايق | تقفل Email Obfuscation، وتتأكد إن الـ SSL على Full (strict) |
| 2 | nginx من aaPanel | 15 دقيقة | بيقفل المحتوى المكرر قبل ما Google يزحف، وبيرجّع تجديد الشهادة |
| 3 | Search Console | 15 دقيقة | sitemap، وطلب أرشفة المقالات الجديدة |
| 4 | Bing | 5 دقايق | استيراد من Search Console |
| 5 | GA4 عن طريق GTM | 10 دقايق | الـ container في الكود، والـ tag بيتعمل من GTM |
| 6 | Google Business Profile | 20 دقيقة، والتحقق بياخد أيام | أطول خطوة، فابدأها بدري |
| 7 | كلمات السر | — | — |

---

## 1. Cloudflare

1. **SSL/TLS → Overview:** خليه **Full (strict)**. الموقع شغال دلوقتي، يعني Cloudflare مش على Flexible. اتأكد بس إنه مش على Full من غير strict.
2. **Scrape Shield → Email Address Obfuscation:** اقفله. الإيميل في الصفحة بيتحول لرابط `/cdn-cgi/l/email-protection`، والـ crawlers وAI search مش بيقروه.
3. بعد ما تخلص الخطوة 2: **Caching → Configuration → Purge Everything**.

## 2. nginx من aaPanel

> السيرفر بيتدار من aaPanel، فمتحطش `deploy/nginx.conf` مكان الـ config كله. الملف ده بيتحط في تاب **URL rewrite** بس، وتاب **Config** بيتعدل فيه سطور معدودة. اتجرب على nginx 1.24 محلي بنفس ترتيب الـ config بتاعك.

### 2.1 قبل أي تعديل

1. **SSL tab:** بص على تاريخ انتهاء الشهادة. لو فاضل أقل من 30 يوم، جدّدها بعد ما تخلص 2.3. السبب إن `/.well-known/` بيرجع 403 دلوقتي، فالتجديد التلقائي ممكن يكون واقف.
2. **نسخة احتياطية:** انسخ محتوى تاب **Config** ومحتوى تاب **URL rewrite** في ملف نصي على جهازك. ده هو الـ rollback.

### 2.2 تاب Config (3 تعديلات)

1. امسح البلوك ده كله. التعديل ده إجباري، لأن البلوك بيقفل `/.well-known/`، والـ rewrite الجديد بيقفل باقي الملفات اللي بتبدأ بنقطة:

```nginx
    # Never serve dotfiles
    location ~ /\. {
        deny all;
    }
```

2. سيب بلوك `map $arg_v $fs_image_cache { ... }` اللي في أول الملف زي ما هو. الـ rewrite بيعتمد عليه، ومن غيره الحفظ هيفشل.
3. اختياري، بس مستحسن: في سطر `ssl_protocols` امسح `TLSv1.1`، وفي سطر `ssl_ciphers` امسح `:EECDH+3DES:RSA+3DES`.
4. **Save**. aaPanel بيعمل `nginx -t` قبل الحفظ، فلو فيه غلط هيظهرلك error ومش هيطبّق.

### 2.3 تاب URL rewrite

1. امسح كل اللي فيه، والصق محتوى `deploy/nginx.conf` من الـ repo كله.
2. **Save**.

### 2.4 تاب PHP version

غيّره لـ **Static**. الموقع مفيهوش PHP، و`include enable-php-83.conf` بيفتح طريق لـ php-fpm من غير ما يكون فيه لازمة.

### 2.5 Rollback

الصق النسختين اللي حفظتهم في 2.1، كل واحدة في التاب بتاعها، وبعدها **Save**.

## 3. التحقق (بعد Purge في Cloudflare)

```bash
for u in / /en /en.html /en/ /404 /og /services/ /en.txt /llms.txt /robots.txt /sitemap.xml /google71c5d0bb23f845f3.html /7eb8d7c186c65ea4a909925cf485e063.txt /.env /.well-known/acme-challenge/test; do printf "%-40s " "$u"; curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" "https://futuresolutionsdev.com$u"; done
```

| الرابط | المتوقع | دلوقتي |
|---|---|---|
| `/` | `301 https://futuresolutionsdev.com/en` | 200 |
| `/en` | `200` | 200 |
| `/en.html` و`/en/` | `301 https://futuresolutionsdev.com/en` | 200 و301 |
| `/404` و`/og` | `404` | 200 وredirect loop |
| `/services/` | `301 https://futuresolutionsdev.com/en/services` (خطوة واحدة) | خطوتين |
| `/en.txt` | `200` | 200 |
| `llms.txt` و`robots.txt` و`sitemap.xml` وملف Google وملف IndexNow | `200` | 200 |
| `/.env` | `403` | 403 |
| `/.well-known/acme-challenge/test` | `404` (الملف مش موجود، بس مش مقفول) | 403 |

```bash
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" https://www.futuresolutionsdev.com/en
```

المتوقع: `301 https://futuresolutionsdev.com/en`.

```bash
curl -sI https://futuresolutionsdev.com/en | grep -i strict-transport
```

```bash
curl -sI https://futuresolutionsdev.com/en.txt | grep -i x-robots
```

الأمرين دول المفروض كل واحد فيهم يطلع سطر. وافتح صفحة مشروع فيها معرض صور (`/en/portfolio/master-v`) واتأكد إن الصور ظاهرة.

## 4. Google Search Console

1. لو الـ property مش موجودة: اعمل **Domain property** لـ `futuresolutionsdev.com` واتحقق بـ DNS TXT من Cloudflare، لأنها بتغطي www وhttp. وسم التحقق (meta tag) موجود على الموقع بالفعل كـ backup.
2. **Sitemaps:** ابعت `https://futuresolutionsdev.com/sitemap.xml`.
3. **URL Inspection → Request indexing** للـ 8 روابط دي. الحد اليومي حوالي 10 روابط:
   - `https://futuresolutionsdev.com/ar/blog/ecommerce-store-cost-egypt`
   - `https://futuresolutionsdev.com/en/blog/ecommerce-store-cost-egypt`
   - `https://futuresolutionsdev.com/ar/blog/saas-platform-cost-egypt`
   - `https://futuresolutionsdev.com/en/blog/saas-platform-cost-egypt`
   - `https://futuresolutionsdev.com/ar/blog/real-estate-app-development`
   - `https://futuresolutionsdev.com/en/blog/real-estate-app-development`
   - `https://futuresolutionsdev.com/ar/blog/ai-for-website-and-app`
   - `https://futuresolutionsdev.com/en/blog/ai-for-website-and-app`
4. بعد أسبوع أو اتنين: افتح **Pages** وابعتلي أي سبب من نوع «Duplicate» أو «Soft 404» أو «Crawled – not indexed».

## 5. Bing Webmaster Tools

1. **Import from Google Search Console**. ده أسرع طريق، وبيجيب الموقع والـ sitemap مع بعض.
2. لو الاستيراد مانفعش: ضيف الموقع يدوي. الـ meta `msvalidate.01` موجودة على الموقع بالفعل.
3. **IndexNow:** بيشتغل لوحده مع كل build. اتأكد في تقرير IndexNow في Bing إن الطلبات واصلة.

## 6. GA4 عن طريق Google Tag Manager

الموقع بقى بيحمّل الـ container `GTM-KPT547SV` في كل الصفحات. القيمة الافتراضية موجودة في `src/Lib/Site.ts`، فمش محتاج تضيف GitHub Variable.

1. analytics.google.com: اعمل Property، وبعدها Web data stream لـ `https://futuresolutionsdev.com`، وانسخ الـ **Measurement ID** (`G-XXXXXXXXXX`).
2. tagmanager.google.com: افتح الـ container `GTM-KPT547SV`، وبعدها **Tags → New → Google Tag**. حط الـ Measurement ID، والـ Trigger يبقى **Initialization - All Pages**. اعمل **Submit** وبعدها **Publish**.
3. ⚠️ **ماتضيفش `NEXT_PUBLIC_GA_ID`** في GitHub. لو اتضاف، GA4 هيتحمّل مرتين وكل زيارة هتتحسب مرتين.
4. اتأكد إن الـ container ظاهر في الموقع بعد ما الـ PR يتدمج والـ build يخلص:

```bash
curl -s https://futuresolutionsdev.com/en | grep -c GTM-KPT547SV
```

   المفروض يطلع رقم أكبر من 0. وبعدها افتح **Realtime** في GA4، وادخل على الموقع من الموبايل، واتأكد إن الزيارة ظهرت.
5. اربط GA4 بـ Search Console من GA4: **Admin → Product links → Search Console links**.

## 7. Google Business Profile

استخدم نفس البيانات المكتوبة في الموقع بالحرف (NAP)، عشان Google يربط الاتنين ببعض:

| الحقل | القيمة |
|---|---|
| الاسم | Future Solutions Dev |
| الفئة الأساسية | Software company |
| المدينة | Cairo, Egypt / القاهرة، مصر |
| التليفون | +20 101 547 1713 |
| الموقع | `https://futuresolutionsdev.com/ar` |
| الإيميل | info@futuresolutionsdev.com |

- لو مفيش مكتب بيستقبل عملاء: اختار **Service-area business** وخبّي العنوان، وحدد مصر والخليج كنطاق للخدمة.
- التحقق غالبًا بيكون بفيديو أو كارت بالبريد، وبياخد من يوم لأكتر من أسبوع.
- بعد ما يتفعل: ابعتلي رابط الـ profile عشان أضيفه في `sameAs` جوه الـ schema.

## 8. كلمات السر

غيّر كل كلمة سر أو key اتشاركت في محادثات قبل كده، وبعدها حدّث أي GitHub Variable أو إعداد على السيرفر بيستخدمها.

---

## لما تخلص

ابعتلي ناتج أمر التحقق في الخطوة 3 وناتج أمر GA4 في الخطوة 6.4، وأنا أراجعهم وأقفل البنود في `Plan/Progress`.
