import { WithPriceNote } from "@/Data/Pricing";
import type { TService } from "./Types";

export const SAAS_SERVICE: TService = {
  Id: "saas",
  Icon: "Cloud",
  Title: { en: "SaaS Platforms", ar: "منصات SaaS" },
  Description: {
    en: "Launch a subscription product that scales smoothly from 10 users to 10K.",
    ar: "أطلق منتجك بنظام الاشتراك ليتوسع بسلاسة من 10 مستخدمين إلى 10 آلاف.",
  },
  MetaTitle: { en: "SaaS and Custom Software Development", ar: "برمجة منصات SaaS وأنظمة مخصصة للشركات" },
  MetaDescription: {
    en: "Multi-tenant SaaS platforms with subscriptions, Stripe, Paymob and Fawry billing, roles, APIs and reports, from MVP to scale.",
    ar: "منصات SaaS متعددة المستأجرين باشتراكات ودفع عبر Stripe وPaymob وFawry، وصلاحيات وتكاملات وتقارير، من أول نسخة حتى التوسع.",
  },
  Intro: {
    en: "We build subscription platforms end to end: multi-tenant architecture, billing, roles, integrations and the reporting your customers pay for. A small first version (MVP) built around one core workflow typically ships in 4 to 8 weeks, and the full platform takes 3 to 6 months or more.",
    ar: "نبني منصات الاشتراك من البداية إلى النهاية: بنية متعددة المستأجرين، والفوترة، والصلاحيات، والتكاملات، والتقارير التي يدفع عملاؤك مقابلها. وتُسلَّم نسخة أولى صغيرة تركز على سير عمل أساسي واحد عادةً خلال 4 إلى 8 أسابيع، أما المنصة الكاملة فتستغرق من 3 إلى 6 أشهر أو أكثر.",
  },
  Features: [
    { en: "Subscriptions and billing built in", ar: "اشتراكات وفوترة مدمجة" },
    { en: "Scales as your users grow", ar: "يتوسع مع نمو مستخدميك" },
    { en: "Admin dashboard included", ar: "لوحة تحكم إدارية جاهزة" },
    { en: "Reports that track your numbers", ar: "تقارير تتابع منها أرقامك" },
  ],
  SubServices: [
    {
      Title: { en: "From idea to first version", ar: "من الفكرة إلى أول نسخة" },
      Text: {
        en: "An MVP focused on the one workflow customers will pay for, ready to sell and measure.",
        ar: "نسخة أولى تركز على سير العمل الذي سيدفع العميل مقابله، جاهزة للبيع والقياس.",
      },
    },
    {
      Title: { en: "Multi-tenant architecture", ar: "بنية متعددة المستأجرين" },
      Text: {
        en: "Each customer's data isolated, with its own subdomain and branding when you need it.",
        ar: "بيانات كل عميل معزولة، مع نطاق فرعي وهوية خاصة به عند الحاجة.",
      },
    },
    {
      Title: { en: "Subscriptions and payments", ar: "الاشتراكات والمدفوعات" },
      Text: {
        en: "Plans, trials, invoices and renewals through Stripe, Paymob or Fawry.",
        ar: "خطط وفترات تجربة وفواتير وتجديد تلقائي عبر Stripe أو Paymob أو Fawry.",
      },
    },
    {
      Title: { en: "Roles and permissions", ar: "الأدوار والصلاحيات" },
      Text: {
        en: "Teams, branches and approvals so every user sees exactly what they should.",
        ar: "فرق وفروع وموافقات، ليرى كل مستخدم ما يخصه فقط.",
      },
    },
    {
      Title: { en: "Integrations and public API", ar: "التكاملات والـ API" },
      Text: {
        en: "WhatsApp Business API, webhooks and a documented REST API your customers can build on.",
        ar: "WhatsApp Business API وWebhooks وواجهة REST موثقة يبني عليها عملاؤك.",
      },
    },
    {
      Title: { en: "Reports and analytics", ar: "التقارير والتحليلات" },
      Text: {
        en: "Dashboards for you and your customers, with exports to Excel and CSV.",
        ar: "لوحات متابعة لك ولعملائك، مع تصدير إلى Excel وCSV.",
      },
    },
  ],
  StackGroups: [
    { Label: { en: "Runtime and frameworks", ar: "بيئة التشغيل والأطر" }, Tools: ["Node.js", "Bun", "Hono", "NestJS", "Go"] },
    { Label: { en: "Data and jobs", ar: "البيانات والمهام" }, Tools: ["PostgreSQL", "Drizzle", "Prisma", "Redis", "BullMQ"] },
    { Label: { en: "Payments", ar: "المدفوعات" }, Tools: ["Stripe", "Paymob", "Fawry"] },
    {
      Label: { en: "Realtime and integrations", ar: "التحديث المباشر والتكاملات" },
      Tools: ["WebSockets", "Socket.IO", "OpenAPI", "WhatsApp Business API"],
    },
  ],
  Deliverables: [
    { en: "An admin dashboard to run the platform", ar: "لوحة إدارة لتشغيل المنصة" },
    { en: "API documentation for integrations", ar: "توثيق الـ API للتكاملات" },
  ],
  Proof: {
    Kind: "product",
    Slug: "est8core",
    Note: {
      en: "Our real estate CRM: multi-tenant, with each brokerage on its own branded subdomain.",
      ar: "نظام CRM العقاري الخاص بنا: متعدد المستأجرين، ولكل شركة وساطة نطاقها وهويتها.",
    },
  },
  Faqs: [
    {
      Question: { en: "How long does it take to launch the first version of a SaaS platform?", ar: "كم يستغرق إطلاق النسخة الأولى من منصة SaaS؟" },
      Answer: {
        en: "A small first version (MVP) built around one core workflow usually ships in 4 to 8 weeks, with a working link you can test every week. The full platform, with every module and integration, takes 3 to 6 months or more.",
        ar: "تُسلَّم نسخة أولى صغيرة تركز على سير عمل أساسي واحد عادةً خلال 4 إلى 8 أسابيع، مع رابط يعمل تختبره كل أسبوع. أما المنصة الكاملة بكل وحداتها وتكاملاتها فتستغرق من 3 إلى 6 أشهر أو أكثر.",
      },
    },
    {
      Question: { en: "Which payment gateways do you integrate for subscriptions?", ar: "ما بوابات الدفع التي تربطونها لتحصيل الاشتراكات؟" },
      Answer: {
        en: "Stripe for international customers, Paymob and Fawry for Egypt, and others your market needs.",
        ar: "Stripe للعملاء الدوليين، وPaymob وFawry لمصر، وأي بوابة أخرى يحتاجها سوقك.",
      },
    },
    {
      Question: { en: "Can each customer of a SaaS platform have their own branding and domain?", ar: "هل يمكن أن يكون لكل عميل في منصة SaaS هويته ونطاقه الخاص؟" },
      Answer: {
        en: "Yes. Each tenant can get its own subdomain, logo and colors, as in Est8Core.",
        ar: "نعم. يمكن أن يحصل كل عميل على نطاق فرعي وشعار وألوان خاصة، كما في Est8Core.",
      },
    },
    {
      Question: { en: "How much does it cost to build a SaaS platform in Egypt?", ar: "كم تكلفة بناء منصة SaaS في مصر؟" },
      Answer: WithPriceNote({
        en: "As a guide for 2026, a custom web platform or SaaS costs EGP 120,000 to 600,000 or more, depending on the roles, integrations and reports it needs. The final price is fixed once the scope is written.",
        ar: "كنطاق استرشادي في 2026، تكلفة منصة الويب المخصصة أو منصة SaaS من 120,000 إلى 600,000 جنيه أو أكثر، حسب ما تحتاجه من صلاحيات وتكاملات وتقارير. والسعر النهائي ثابت ويتحدد بعد كتابة السكوب.",
      }),
    },
    {
      Question: { en: "Who owns the code of the platform you build?", ar: "لمن تعود ملكية كود المنصة التي تبنونها؟" },
      Answer: {
        en: "You do, 100%. The code, design and data are yours, delivered with documentation, and any developer can continue the work after us.",
        ar: "لك بالكامل. يُسلَّم إليك الكود والتصميم والبيانات مع التوثيق، ويستطيع أي مطوّر استكمال العمل بعدنا.",
      },
    },
  ],
  Steps: [
    {
      Title: { en: "Free consultation", ar: "استشارة مجانية" },
      Text: {
        en: "We listen to the idea and agree on the smallest first version your customers would pay for.",
        ar: "نستمع إلى الفكرة ونتفق على أصغر نسخة أولى يدفع عملاؤك مقابلها.",
      },
    },
    {
      Title: { en: "Written scope and fixed price", ar: "سكوب مكتوب وسعر ثابت" },
      Text: {
        en: "Tenancy, roles, payment gateways and integrations are written down with a timeline and one known price.",
        ar: "نكتب بنية المستأجرين والصلاحيات وبوابات الدفع والتكاملات، مع جدول زمني وسعر واحد معروف.",
      },
    },
    {
      Title: { en: "A working link every week", ar: "رابط يعمل كل أسبوع" },
      Text: {
        en: "You test a working link every week. A small first version (MVP) typically ships in 4 to 8 weeks, and the full platform takes 3 to 6 months or more.",
        ar: "تختبر رابطًا يعمل كل أسبوع. وتُسلَّم نسخة أولى صغيرة عادةً خلال 4 إلى 8 أسابيع، أما المنصة الكاملة فتستغرق من 3 إلى 6 أشهر أو أكثر.",
      },
    },
    {
      Title: { en: "Launch and growth", ar: "الإطلاق والتوسع" },
      Text: {
        en: "We launch, hand over the admin dashboard and the API documentation, and stay with you for maintenance and the next features.",
        ar: "نطلق المنصة ونسلّمك لوحة الإدارة وتوثيق الـ API، ونبقى معك للصيانة والميزات التالية.",
      },
    },
  ],
  Guides: ["saas-platform-cost-egypt", "real-estate-crm-system", "erp-solutions", "fintech-solutions", "how-to-choose-software-company"],
};
