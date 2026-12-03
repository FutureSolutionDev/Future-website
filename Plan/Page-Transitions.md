# انتقالات الصفحات: ستارة باسم الصفحة + Morph للأعمال

القرار (Sabry، 2026-12-03): الستارة للتنقل العادي، والـ Morph لما نفتح مشروع من «أعمالنا» ونرجع منه. المرجع اللي اتجرّب: https://claude.ai/artifact/8e7vCz16VksBS8MYjPtbSG

## السلوك

| الحالة | اللي بيحصل |
|---|---|
| ضغطة على رابط داخلي | لوح سماوي، وفوقه لوح كحلي عليه اسم الصفحة الجاية، بيطلعوا من تحت (حوالي 650ms) ← `router.push` ← نستنى الـ pathname يتغير ← اللوح يكمّل لفوق (حوالي 720ms) والمحتوى يظهر بالتتابع |
| كارت مشروع ← صفحة المشروع، والرجوع منها | من غير ستارة: `<ViewTransition name="project-<slug>">` على صورة الكارت وصورة الغلاف، والباقي بيظهر بالتتابع |
| Back/Forward من المتصفح | من غير ستارة، لأن المتصفح بيبدأ التنقل قبلنا. نكتفي بظهور المحتوى بالتتابع |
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
