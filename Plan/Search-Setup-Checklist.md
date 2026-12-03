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
| 1 | Cloudflare | 5 دقايق | وضع SSL لازم يكون صح قبل nginx، وإلا هيحصل redirect loop |
| 2 | nginx | 15 دقيقة | بيقفل المحتوى المكرر قبل ما Google يزحف |
| 3 | Search Console | 15 دقيقة | sitemap، وطلب أرشفة المقالات الجديدة |
| 4 | Bing | 5 دقايق | استيراد من Search Console |
| 5 | GA4 | 10 دقايق | محتاج rebuild |
| 6 | Google Business Profile | 20 دقيقة، والتحقق بياخد أيام | أطول خطوة، فابدأها بدري |
| 7 | كلمات السر | — | — |

---

## 1. Cloudflare

1. **SSL/TLS → Overview:** خلي الوضع **Full (strict)**.
   - ⚠️ ملف nginx الجديد بيعمل redirect من 80 لـ 443. لو Cloudflare على **Flexible**، الموقع هيدخل في redirect loop ويقع.
   - Full (strict) محتاج شهادة صالحة على السيرفر، وده بنتأكد منه في الخطوة 2.3.
2. **Scrape Shield → Email Address Obfuscation:** اقفله. الإيميل في الصفحة بيتحول لرابط `/cdn-cgi/l/email-protection` اللي الـ crawlers وAI search مش بيقروه.
3. بعد ما تخلص nginx: **Caching → Configuration → Purge Everything**.

## 2. nginx على السيرفر

1. اعرف اسم الملف الحالي:

```bash
ls -l /etc/nginx/sites-enabled/
```

2. خد نسخة احتياطية (غيّر الاسم لو مختلف):

```bash
sudo cp /etc/nginx/sites-available/futuresolutionsdev.com /root/nginx-futuresolutions.bak.$(date +%F)
```

3. اتأكد إن الشهادة موجودة:

```bash
sudo ls /etc/letsencrypt/live/futuresolutionsdev.com/
```

   لو مش موجودة، اعملها قبل أي خطوة تانية:

```bash
sudo certbot certonly --nginx -d futuresolutionsdev.com -d www.futuresolutionsdev.com
```

4. اتأكد إن مسار الموقع مطابق لسطر `root` في الملف:

```bash
ls /var/www/futuresolutions/out/en.html
```

   لو فرع `build` بيتسحب في مسار تاني، عدّل سطر `root /var/www/futuresolutions/out;` في الملف قبل ما ترفعه.

5. ارفع الملف من جهازك (من جوه الـ repo):

```bash
scp deploy/nginx.conf USER@SERVER:/tmp/futuresolutionsdev.com
```

6. طبّقه، ولو `nginx -t` فشل مفيش حاجة هتتغير:

```bash
sudo cp /tmp/futuresolutionsdev.com /etc/nginx/sites-available/futuresolutionsdev.com && sudo nginx -t && sudo systemctl reload nginx
```

7. **Rollback** لو حصلت أي مشكلة:

```bash
sudo cp /root/nginx-futuresolutions.bak.$(date +%F) /etc/nginx/sites-available/futuresolutionsdev.com && sudo systemctl reload nginx
```

## 3. التحقق بعد nginx (بعد Purge في Cloudflare)

```bash
for u in / /en.html /404 /en.txt /llms.txt /robots.txt /sitemap.xml /google71c5d0bb23f845f3.html /7eb8d7c186c65ea4a909925cf485e063.txt; do printf "%-40s " "$u"; curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" "https://futuresolutionsdev.com$u"; done
```

| الرابط | المتوقع |
|---|---|
| `/` | `301 https://futuresolutionsdev.com/en` |
| `/en.html` | `301 https://futuresolutionsdev.com/en` |
| `/404` | `404` |
| `/en.txt` | `200`، ومعاه header `x-robots-tag: noindex` |
| `llms.txt` و`robots.txt` و`sitemap.xml` وملف Google وملف IndexNow | `200` من غير redirect |

```bash
curl -s -o /dev/null -w "%{http_code} %{redirect_url}\n" https://www.futuresolutionsdev.com/en
```

المتوقع: `301 https://futuresolutionsdev.com/en`.

```bash
curl -sI https://futuresolutionsdev.com/en.txt | grep -i x-robots
```

افتح كمان صفحة مشروع فيها معرض صور (`/en/portfolio/...`) واتأكد إن الصور ظاهرة. الـ autoindex للفولدرات `Projects/` و`Products/` موجود في نفس الملف.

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

## 6. GA4

1. analytics.google.com → اعمل Property جديدة → Web data stream لـ `https://futuresolutionsdev.com` → انسخ الـ **Measurement ID** (`G-XXXXXXXXXX`).
2. GitHub → الـ repo → **Settings → Secrets and variables → Actions → Variables** → ضيف `NEXT_PUBLIC_GA_ID` بالقيمة دي. ده Variable، مش Secret، لأن الـ workflow بيقرا `vars.NEXT_PUBLIC_GA_ID`.
3. **Actions → Build → Run workflow** على master. ده بيعمل rebuild.
4. اتأكد إن الـ tag ظهر:

```bash
curl -s https://futuresolutionsdev.com/en | grep -c googletagmanager
```

   المفروض الرقم يبقى أكبر من 0. بعد كده افتح **Realtime** في GA4 وادخل على الموقع.
5. اربط GA4 بـ Search Console: في GA4 من **Admin → Product links → Search Console links**.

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
