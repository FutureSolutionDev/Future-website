import { WithPriceNote } from "@/Data/Pricing";
import type { TService } from "./Types";

export const WEB_SERVICE: TService = {
  Id: "web",
  Icon: "Code",
  Title: { en: "Web Development", ar: "تطوير المواقع" },
  Description: {
    en: "Websites that load fast, rank on Google and turn visitors into paying customers.",
    ar: "مواقع سريعة تتصدر نتائج البحث وتحوّل الزوار إلى عملاء.",
  },
  MetaTitle: { en: "Web Development Company in Egypt", ar: "تصميم وبرمجة مواقع في مصر" },
  MetaDescription: {
    en: "Fast bilingual websites, custom stores and web apps built with Next.js and React, made to rank on Google and convert visitors.",
    ar: "مواقع ومتاجر وتطبيقات ويب ثنائية اللغة بـ Next.js وReact، سريعة ومهيأة لتصدر Google وتحويل الزوار إلى عملاء.",
  },
  Intro: {
    en: "We build websites and web apps on Next.js and React that load fast, rank on Google and are easy for your team to run. Every project starts from the goal behind it: more inquiries, more sales or less manual work.",
    ar: "نبني المواقع وتطبيقات الويب بـ Next.js وReact لتكون سريعة وتتصدر نتائج Google ويسهل على فريقك إدارتها. ويبدأ كل مشروع من هدفه: استفسارات أكثر، أو مبيعات أكثر، أو عمل يدوي أقل.",
  },
  Features: [
    { en: "Loads in under a second", ar: "تحميل في أقل من ثانية" },
    { en: "Built to rank on Google", ar: "مهيأ لتصدّر نتائج Google" },
    { en: "Flawless on mobile", ar: "مثالي على الموبايل" },
    { en: "Designed to convert visitors", ar: "مصمم لتحويل الزوار إلى عملاء" },
  ],
  SubServices: [
    {
      Title: { en: "Company websites", ar: "مواقع الشركات" },
      Text: {
        en: "A fast Arabic and English site that explains what you do and turns visitors into inquiries.",
        ar: "موقع سريع بالعربية والإنجليزية يشرح ما تقدمه ويحوّل الزائر إلى استفسار.",
      },
    },
    {
      Title: { en: "Campaign landing pages", ar: "صفحات هبوط للحملات" },
      Text: {
        en: "Pages built for one offer and one action, measured against what you spend on ads.",
        ar: "صفحات مبنية لعرض واحد وإجراء واحد، وتُقاس نتائجها مقابل ما تنفقه على الإعلانات.",
      },
    },
    {
      Title: { en: "Custom online stores", ar: "متاجر إلكترونية مخصصة" },
      Text: {
        en: "Your own store with your checkout, payment gateways and inventory, without platform commissions.",
        ar: "متجرك الخاص بخطوات الشراء وبوابات الدفع والمخزون التي تناسبك، دون عمولات منصات.",
      },
    },
    {
      Title: { en: "Portals and dashboards", ar: "البوابات ولوحات التحكم" },
      Text: {
        en: "Customer portals, admin panels and internal tools that replace scattered spreadsheets.",
        ar: "بوابات العملاء ولوحات الإدارة والأدوات الداخلية التي تحل محل الجداول المتفرقة.",
      },
    },
    {
      Title: { en: "Web applications", ar: "تطبيقات الويب" },
      Text: {
        en: "Interactive apps with live data, built with React and Vite and connected to your systems.",
        ar: "تطبيقات تفاعلية ببيانات مباشرة، مبنية بـ React وVite ومتصلة بأنظمتك.",
      },
    },
    {
      Title: { en: "Rebuilds and speed fixes", ar: "إعادة البناء وتحسين السرعة" },
      Text: {
        en: "Move an old or slow site to a modern stack and fix Core Web Vitals and SEO without losing rankings.",
        ar: "ننقل الموقع القديم أو البطيء إلى تقنيات حديثة، ونصلح مؤشرات Core Web Vitals والـ SEO دون خسارة ترتيبك.",
      },
    },
  ],
  StackGroups: [
    {
      Label: { en: "Interface", ar: "الواجهة" },
      Tools: ["Next.js", "React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Framer Motion", "GSAP"],
    },
    {
      Label: { en: "Data and forms", ar: "البيانات والنماذج" },
      Tools: ["TanStack Query", "SWR", "Zustand", "Redux Toolkit", "React Hook Form", "Zod"],
    },
    {
      Label: { en: "Server", ar: "الخادم" },
      Tools: ["Node.js", "Bun", "Hono", "Express", "NestJS", "Go", "Laravel", "PHP", ".NET"],
    },
    {
      Label: { en: "Databases and APIs", ar: "قواعد البيانات والـ APIs" },
      Tools: ["PostgreSQL", "MySQL", "MariaDB", "MongoDB", "REST", "OpenAPI", "GraphQL", "tRPC"],
    },
  ],
  Deliverables: [
    { en: "A speed and SEO report at launch", ar: "تقرير سرعة وSEO عند الإطلاق" },
    { en: "An admin panel to edit your content", ar: "لوحة تحكم لتعديل المحتوى بنفسك" },
  ],
  Proof: {
    Kind: "project",
    Slug: "adham-fathallah",
    Note: {
      en: "A bilingual property platform serving 20K+ buyers, with live developer prices.",
      ar: "منصة عقارية ثنائية اللغة يتصفحها أكثر من 20 ألف مشترٍ، بأسعار مطورين محدّثة.",
    },
  },
  Faqs: [
    {
      Question: { en: "Will my website work in Arabic and English?", ar: "هل يعمل موقعي بالعربية والإنجليزية؟" },
      Answer: {
        en: "Yes. We build both languages from day one, with a right-to-left layout done properly rather than added later.",
        ar: "نعم. نبني اللغتين من اليوم الأول، مع اتجاه صحيح من اليمين لليسار وليس مضافًا لاحقًا.",
      },
    },
    {
      Question: { en: "Can I update my website content myself?", ar: "هل أستطيع تعديل محتوى موقعي بنفسي؟" },
      Answer: {
        en: "Yes. You get an admin panel to update text, images and pages without a developer.",
        ar: "نعم. تحصل على لوحة تحكم تعدّل منها النصوص والصور والصفحات دون الحاجة إلى مطوّر.",
      },
    },
    {
      Question: { en: "Can you improve my current site instead of rebuilding it?", ar: "هل يمكن تحسين موقعي الحالي بدل إعادة بنائه؟" },
      Answer: {
        en: "Often, yes. We start with a speed and SEO audit, then decide with you whether to optimize or rebuild.",
        ar: "غالبًا نعم. نبدأ بفحص للسرعة والـ SEO، ثم نقرر معك هل الأفضل التحسين أم إعادة البناء.",
      },
    },
    {
      Question: { en: "How much does a website cost in Egypt?", ar: "كم تكلفة تصميم موقع إلكتروني في مصر؟" },
      Answer: WithPriceNote({
        en: "As a guide for 2026: EGP 15,000 to 60,000 for a company website, EGP 40,000 to 200,000 for an online store, and EGP 120,000 to 600,000 or more for a custom platform. The final price is fixed once the scope is written.",
        ar: "كنطاق استرشادي في 2026: من 15,000 إلى 60,000 جنيه للموقع التعريفي، ومن 40,000 إلى 200,000 جنيه للمتجر الإلكتروني، ومن 120,000 إلى 600,000 جنيه أو أكثر للمنصة المخصصة. والسعر النهائي ثابت ويتحدد بعد كتابة السكوب.",
      }),
    },
    {
      Question: { en: "How long does it take to build a website?", ar: "كم يستغرق تصميم وبرمجة موقع إلكتروني؟" },
      Answer: {
        en: "A company website typically takes 4 to 6 weeks, an online store 8 to 14 weeks, and a custom platform 3 to 6 months or more. The timeline depends on the scope and on how fast content and feedback arrive.",
        ar: "الموقع التعريفي يستغرق عادةً من 4 إلى 6 أسابيع، والمتجر الإلكتروني من 8 إلى 14 أسبوعًا، والمنصة المخصصة من 3 إلى 6 أشهر أو أكثر. وتتوقف المدة على النطاق وعلى سرعة وصول المحتوى والملاحظات.",
      },
    },
  ],
  Pricing: {
    Caption: { en: "Website prices and timelines in Egypt by project type", ar: "أسعار ومدد تنفيذ المواقع في مصر حسب نوع المشروع" },
    Tiers: [
      {
        Title: { en: "Company website", ar: "موقع تعريفي للشركة" },
        Range: { en: "EGP 15K to 60K", ar: "15 إلى 60 ألف جنيه" },
        Min: 15000,
        Max: 60000,
        Duration: { en: "4 to 6 weeks", ar: "4 إلى 6 أسابيع" },
        Text: {
          en: "5 to 10 pages, a clean mobile-friendly design, basic SEO setup and a contact form.",
          ar: "من 5 إلى 10 صفحات، بتصميم نظيف متجاوب مع الموبايل، وإعداد SEO أساسي، ونموذج تواصل.",
        },
      },
      {
        Title: { en: "Online store", ar: "متجر إلكتروني" },
        Range: { en: "EGP 40K to 200K", ar: "40 إلى 200 ألف جنيه" },
        Min: 40000,
        Max: 200000,
        Duration: { en: "8 to 14 weeks", ar: "8 إلى 14 أسبوعًا" },
        Text: {
          en: "Product catalog, cart, a payment gateway, order management and a basic admin panel.",
          ar: "عرض المنتجات، وسلة تسوق، وبوابة دفع، وإدارة الطلبات، ولوحة تحكم أساسية.",
        },
      },
      {
        Title: { en: "Custom web platform", ar: "منصة ويب مخصصة" },
        Range: { en: "From EGP 120K", ar: "من 120 ألف جنيه" },
        Min: 120000,
        Duration: { en: "3 to 6 months or more", ar: "3 إلى 6 أشهر أو أكثر" },
        Text: {
          en: "A booking system, marketplace or multi-tenant platform with sign-in, roles, data and integrations. Mid-complexity projects reach EGP 600K or more.",
          ar: "نظام حجز أو سوق إلكتروني أو منصة متعددة المستأجرين، بتسجيل دخول وصلاحيات وبيانات وتكاملات. والمشاريع متوسطة التعقيد تصل إلى 600 ألف جنيه أو أكثر.",
        },
      },
    ],
    Note: {
      en: "Guideline ranges for Egypt in 2026. The final price is fixed in a written scope before you sign.",
      ar: "نطاقات استرشادية لسوق مصر في 2026، والسعر النهائي ثابت في سكوب مكتوب قبل التوقيع.",
    },
    Guide: "website-development-cost-egypt",
  },
  Steps: [
    {
      Title: { en: "Free consultation", ar: "استشارة مجانية" },
      Text: {
        en: "We start from the goal behind the site: more inquiries, more sales or less manual work, and tell you honestly what is worth building.",
        ar: "نبدأ من هدف الموقع: استفسارات أكثر، أو مبيعات أكثر، أو عمل يدوي أقل، ونخبرك بصراحة بما يستحق البناء.",
      },
    },
    {
      Title: { en: "Written scope and fixed price", ar: "سكوب مكتوب وسعر ثابت" },
      Text: {
        en: "The pages, features, timeline and one known price are written down before any code.",
        ar: "نكتب الصفحات والميزات والجدول الزمني وسعرًا واحدًا معروفًا قبل كتابة أي كود.",
      },
    },
    {
      Title: { en: "A working link every week", ar: "رابط يعمل كل أسبوع" },
      Text: {
        en: "You open a working link every week, in Arabic and English, and see real progress from week one.",
        ar: "تفتح كل أسبوع رابطًا يعمل بالعربية والإنجليزية، وترى تقدمًا حقيقيًا منذ الأسبوع الأول.",
      },
    },
    {
      Title: { en: "Launch and handover", ar: "الإطلاق والتسليم" },
      Text: {
        en: "We launch with a speed and SEO report, hand over the admin panel and train your team to edit the content.",
        ar: "نطلق الموقع مع تقرير سرعة وSEO، ونسلّمك لوحة التحكم، وندرّب فريقك على تعديل المحتوى.",
      },
    },
  ],
  Guides: ["website-development-cost-egypt", "ecommerce-store-cost-egypt", "custom-website-vs-website-builders", "how-to-choose-software-company", "e-commerce-solutions", "real-estate-website-development"],
};
