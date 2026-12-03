# انتقالات الصفحات: ستارة باسم الصفحة + Morph للأعمال

القرار (Sabry، 2026-12-03): الستارة للتنقل العادي، والـ Morph لما نفتح مشروع من «أعمالنا» ونرجع منه. المرجع اللي اتجرّب: https://claude.ai/artifact/8e7vCz16VksBS8MYjPtbSG

## السلوك

| الحالة | اللي بيحصل |
|---|---|
| ضغطة على رابط داخلي | لوح سماوي، وفوقه لوح كحلي عليه اسم الصفحة الجاية، بيطلعوا من تحت (حوالي 360ms، ومعاها `router.prefetch`) ← `router.push` ← نستنى الـ pathname يتغير ← اللوح يكمّل لفوق (حوالي 480ms) والمحتوى يظهر بالتتابع. الإجمالي حوالي ثانية |
| كارت مشروع ← صفحة المشروع، والرجوع منها | من غير ستارة: `<ViewTransition name="project-<slug>">` على صورة الكارت وصورة الغلاف، والباقي بيظهر بالتتابع |
| Back/Forward من المتصفح | من غير ستارة ومن غير حركة، لأن المتصفح بيبدأ التنقل قبلنا |
| Ctrl/Cmd+click، `target=_blank`، رابط خارجي، `#hash`، نفس الصفحة، تغيير اللغة | من غير أي تدخل |
| `prefers-reduced-motion` | من غير أي حركة |
| الصفحة الجديدة اتأخرت أكتر من 3 ثواني | الستارة تفتح بأي حال، عشان الزائر ما يتحبسش ورا شاشة كحلي |

## الملفات

| الملف | التغيير |
|---|---|
| `src/Components/Common/PageTransition/PageTransition.tsx` (جديد) | client: اعتراض الضغطات، وحركة الستارة بـ WAAPI، ومتابعة `usePathname`، وظهور المحتوى بالتتابع |
| `src/app/[lang]/layout.tsx` | تركيب `<PageTransition Labels={...} />` وتمرير أسماء الصفحات من القاموس |
| `src/Components/Public/Work/ProjectCard.tsx` و`FeaturedCase.tsx` | `<ViewTransition>` حوالين الصورة، و`data-transition="morph"` على الرابط |
| `src/Components/Public/Work/DetailLayout.tsx` | `<ViewTransition>` حوالين صورة الغلاف بنفس الاسم |
| `src/Styles/Globals.css` | كلاسات الستارة، ومدة وشكل الـ morph، وreduced-motion |

**مش هيتغير:** المحتوى، والـ SEO، والـ HTML اللي بيوصل لمحركات البحث (الستارة مش موجودة في الـ HTML اللي بيترندر على السيرفر)، وأي مكتبة. الحجم المتوقع حوالي 3KB.

## التحقق

typecheck وlint وbuild. بعدها Playwright: تنقل عادي، وكارت مشروع ورجوع، وBack، وCtrl+click، وreduced-motion، على الديسكتوب وiPhone.

## إصلاحات بعد التجربة (2026-12-03)

ملاحظة Sabry: "صعبة وبطيئة وبترعش وبتكرر". الأسباب اللي لقيناها بالتسجيل في Chromium (headed):

| العَرَض | السبب | الإصلاح |
|---|---|---|
| اسم الصفحة بيتكرر | React بيعمل View Transition مع كل `router.push`، والـ snapshot بتاع الصفحة كان بياخد الستارة جواه، فتظهر نسختين | الستارة ليها `view-transition-name: page-curtain`، والنسخة القديمة مخفية والجديدة من غير حركة |
| الـ morph مش ظاهر والهيدر بيختفي | لما الـ root مش بيتحرك، React بيصغّر `::view-transition` لـ 0×0، وChromium بيقص الصورة الطايرة | `::view-transition { width/height: 100% !important }` |
| الصفحة بتتزحلق لفوق بعد الـ morph | `scroll-behavior: smooth` على `html`، وNext 16 ما بقاش يلغيه وقت التنقل | `data-scroll-behavior="smooth"` على `<html>` |
| رعشة في المحتوى | ظهور المحتوى بالـ JS كان بيشتغل بعد الـ snapshot، والـ Hero بيعيد `animate-rise` | الظهور بالتتابع بقى في الستارة بس، و`data-entrance` يقفل حركة الـ Hero بعد أول تنقل |
| غلاف المشروع فاضي وقت الـ morph | الصورة ما كانتش اتحملت | preload عند الـ hover بنفس `srcset` و`sizes` بتوع الغلاف (`MORPH_COVER_SIZES`) |
| بطء | الإجمالي كان حوالي 1.7 ثانية | توقيتات أقصر و`router.prefetch` مع بداية الستارة، فالإجمالي بقى حوالي ثانية |
