import { WithPriceNote } from "@/Data/Pricing";
import type { TService } from "./Types";

export const MOBILE_SERVICE: TService = {
  Id: "mobile",
  Icon: "Smartphone",
  Title: { en: "Mobile Apps", ar: "تطبيقات الموبايل" },
  Description: {
    en: "Apps your customers keep coming back to, on iPhone and Android alike.",
    ar: "تطبيقات يعود إليها عملاؤك يوميًا على iPhone وAndroid معًا.",
  },
  MetaTitle: { en: "Mobile App Development Company in Egypt", ar: "تطوير تطبيقات موبايل في مصر: iOS وAndroid" },
  MetaDescription: {
    en: "iPhone and Android apps from one codebase with Flutter, from EGP 50,000, with an admin panel and store publishing in your name. Free consultation.",
    ar: "تطبيقات iPhone وAndroid من كود واحد بـ Flutter، تبدأ من 50 ألف جنيه، مع لوحة تحكم ونشر على المتاجر باسمك. الاستشارة مجانية.",
  },
  Intro: {
    en: "A mobile app development company in Cairo. We build apps for iPhone and Android from one codebase with Flutter or React Native, connect them to your systems and publish them on both stores under your name.",
    ar: "شركة تطوير تطبيقات موبايل في القاهرة. نبني تطبيقات الجوال لـ iPhone وAndroid من كود واحد بـ Flutter أو React Native، ونربطها بأنظمتك، وننشرها على المتجرين باسمك.",
  },
  Features: [
    { en: "One app for iOS and Android", ar: "تطبيق واحد لنظامي iOS وAndroid" },
    { en: "Notifications that bring users back", ar: "إشعارات تعيد عملاءك إليك" },
    { en: "Works even offline", ar: "يعمل حتى دون اتصال بالإنترنت" },
    { en: "Store-ready from day one", ar: "جاهز للنشر على المتاجر" },
  ],
  SubServices: [
    {
      Title: { en: "Customer apps", ar: "تطبيقات العملاء" },
      Text: {
        en: "Ordering, booking and browsing apps that keep your brand on your customer's home screen.",
        ar: "تطبيقات طلب وحجز وتصفح تُبقي علامتك على شاشة عميلك الرئيسية.",
      },
    },
    {
      Title: { en: "Field team apps", ar: "تطبيقات الفرق الميدانية" },
      Text: {
        en: "Tools for sales reps, drivers and inspectors that keep working when the signal drops.",
        ar: "أدوات لمندوبي المبيعات والسائقين والمفتشين تستمر في العمل عند انقطاع الشبكة.",
      },
    },
    {
      Title: { en: "A companion app for your platform", ar: "تطبيق مكمّل لمنصتك" },
      Text: {
        en: "The mobile side of your web system, sharing the same accounts, data and API.",
        ar: "الجانب المحمول من نظامك على الويب، بالحسابات والبيانات والـ API نفسها.",
      },
    },
    {
      Title: { en: "Notifications and engagement", ar: "الإشعارات والتفاعل" },
      Text: {
        en: "Targeted push notifications that bring users back at the right moment.",
        ar: "إشعارات موجهة تعيد المستخدم إلى التطبيق في الوقت المناسب.",
      },
    },
    {
      Title: { en: "Store publishing", ar: "النشر على المتاجر" },
      Text: {
        en: "Listings, review requirements and releases on Google Play and the App Store, handled for you.",
        ar: "نتولى صفحات التطبيق ومتطلبات المراجعة والإصدارات على Google Play وApp Store.",
      },
    },
    {
      Title: { en: "Updates and upkeep", ar: "التحديث والصيانة" },
      Text: {
        en: "New features and compatibility with every new iOS and Android release.",
        ar: "ميزات جديدة وتوافق مع كل إصدار جديد من iOS وAndroid.",
      },
    },
  ],
  StackGroups: [
    { Label: { en: "Cross-platform", ar: "تعدد المنصات" }, Tools: ["Flutter", "Dart", "React Native", "Expo"] },
    {
      Label: { en: "App services", ar: "خدمات التطبيق" },
      Tools: ["Firebase Auth", "Firebase Cloud Messaging", "Crashlytics"],
    },
    { Label: { en: "Backend and data", ar: "الخادم والبيانات" }, Tools: ["Node.js", "PostgreSQL", "REST", "WebSockets"] },
    { Label: { en: "Stores", ar: "المتاجر" }, Tools: ["Google Play", "App Store"] },
  ],
  Deliverables: [
    { en: "Store listings and release builds", ar: "صفحات المتجر ونسخ الإصدار جاهزة" },
    { en: "Crash and usage tracking from day one", ar: "تتبع الأعطال والاستخدام من اليوم الأول" },
  ],
  Proof: {
    Kind: "project",
    Slug: "adham-fathallah",
    Note: {
      en: "A property app live on Google Play, connected to the same platform as the website.",
      ar: "تطبيق عقاري منشور على Google Play ومتصل بالمنصة نفسها التي يعمل عليها الموقع.",
    },
  },
  Faqs: [
    {
      Question: { en: "Flutter or React Native?", ar: "Flutter أم React Native؟" },
      Answer: {
        en: "We choose per project: Flutter for highly custom interfaces, React Native when you already run a React web stack and want to share logic.",
        ar: "نختار حسب المشروع: Flutter للواجهات المخصصة بالكامل، وReact Native إذا كان لديك موقع React وتريد مشاركة المنطق بينهما.",
      },
    },
    {
      Question: { en: "Do I need two separate apps for iPhone and Android?", ar: "هل أحتاج إلى تطبيقين منفصلين لـ iPhone وAndroid؟" },
      Answer: {
        en: "No. One codebase serves both iPhone and Android, which lowers cost and keeps both versions in sync.",
        ar: "لا. كود واحد يخدم iPhone وAndroid معًا، وهذا يقلل التكلفة ويُبقي النسختين متطابقتين.",
      },
    },
    {
      Question: { en: "Who publishes the app on the stores?", ar: "من ينشر التطبيق على المتاجر؟" },
      Answer: {
        en: "We do, under your own developer accounts, so the app always stays in your name.",
        ar: "نحن ننشره من حسابات المطوّر الخاصة بك، فيبقى التطبيق باسمك دائمًا.",
      },
    },
    {
      Question: { en: "How much does a mobile app cost?", ar: "كم تكلفة تطبيق الموبايل؟" },
      Answer: WithPriceNote({
        en: "EGP 50,000 to 150,000 for a simple app, EGP 150,000 to 400,000 for a mid-size app with online payments and an admin panel, and from EGP 400,000 for complex apps such as delivery apps. The final price is fixed once the scope is written.",
        ar: "من 50 إلى 150 ألف جنيه للتطبيق البسيط، ومن 150 إلى 400 ألف جنيه للتطبيق المتوسط بدفع إلكتروني ولوحة تحكم، ومن 400 ألف جنيه للتطبيقات المعقدة مثل تطبيقات التوصيل. والسعر النهائي ثابت ويتحدد بعد كتابة السكوب.",
      }),
    },
    {
      Question: { en: "How long does it take to build an app?", ar: "كم يستغرق بناء التطبيق؟" },
      Answer: {
        en: "4 to 8 weeks for a simple app, 8 to 16 weeks for a mid-size app, and 16 weeks or more for a complex one. The timeline is written in the scope with the milestones.",
        ar: "من 4 إلى 8 أسابيع للتطبيق البسيط، ومن 8 إلى 16 أسبوعًا للمتوسط، و16 أسبوعًا أو أكثر للمعقد. والمدة مكتوبة في السكوب مع مراحل التسليم.",
      },
    },
    {
      Question: { en: "Can I start with a small first version of the app?", ar: "هل أستطيع البدء بنسخة أولى صغيرة من التطبيق؟" },
      Answer: {
        en: "Yes, and we recommend it. We launch the features that prove the idea first, then add the rest based on real usage.",
        ar: "نعم، وننصح بذلك. نطلق أولًا الميزات التي تثبت الفكرة، ثم نضيف الباقي بناءً على الاستخدام الحقيقي.",
      },
    },
    {
      Question: { en: "Can I launch on Android only first?", ar: "هل يمكن الإطلاق على Android فقط في البداية؟" },
      Answer: {
        en: "Yes. If most of your customers use Android, we publish there first and add iPhone later from the same code.",
        ar: "نعم. إذا كان أغلب عملائك على Android ننشر عليه أولًا، ونضيف iPhone لاحقًا من الكود نفسه.",
      },
    },
    {
      Question: { en: "What happens after the app launches?", ar: "ماذا يحدث بعد إطلاق التطبيق؟" },
      Answer: {
        en: "We track crashes and usage, and a yearly maintenance contract keeps the app compatible with new iOS and Android releases and store requirements.",
        ar: "نتابع الأعطال والاستخدام، وعقد صيانة سنوي يُبقي التطبيق متوافقًا مع إصدارات iOS وAndroid الجديدة ومتطلبات المتاجر.",
      },
    },
  ],
  Pricing: {
    Caption: { en: "Mobile app prices and timelines in Egypt by app type", ar: "أسعار ومدد تنفيذ تطبيقات الموبايل في مصر حسب نوع التطبيق" },
    Tiers: [
      {
        Title: { en: "Simple app", ar: "تطبيق بسيط" },
        Range: { en: "EGP 50K to 150K", ar: "50 إلى 150 ألف جنيه" },
        Min: 50000,
        Max: 150000,
        Duration: { en: "4 to 8 weeks", ar: "4 إلى 8 أسابيع" },
        Text: {
          en: "Sign-in, content or services, a simple booking or order, notifications and a basic admin panel.",
          ar: "تسجيل دخول، وعرض محتوى أو خدمات، وحجز أو طلب بسيط، وإشعارات، ولوحة تحكم أساسية.",
        },
      },
      {
        Title: { en: "Mid-size app", ar: "تطبيق متوسط" },
        Range: { en: "EGP 150K to 400K", ar: "150 إلى 400 ألف جنيه" },
        Min: 150000,
        Max: 400000,
        Duration: { en: "8 to 16 weeks", ar: "8 إلى 16 أسبوعًا" },
        Text: {
          en: "Customer accounts, online payments, booking or a cart, and a full admin panel with reports.",
          ar: "حسابات للعملاء، ودفع إلكتروني، وحجز أو سلة، ولوحة تحكم كاملة بالتقارير.",
        },
      },
      {
        Title: { en: "Complex app", ar: "تطبيق معقد" },
        Range: { en: "From EGP 400K", ar: "من 400 ألف جنيه" },
        Min: 400000,
        Duration: { en: "16 weeks or more", ar: "16 أسبوعًا أو أكثر" },
        Text: {
          en: "Several apps working together, such as delivery or a marketplace, with live tracking and payouts.",
          ar: "أكثر من تطبيق يعملون معًا، مثل التوصيل أو السوق الإلكتروني، بتتبع مباشر وتسويات مالية.",
        },
      },
    ],
    Note: {
      en: "One app for Android and iPhone. The final price is fixed in a written scope before you sign.",
      ar: "السعر لتطبيق واحد يعمل على Android وiPhone، والسعر النهائي ثابت في سكوب مكتوب قبل التوقيع.",
    },
    Guide: "mobile-app-cost-egypt",
  },
  Steps: [
    {
      Title: { en: "Consultation and written scope", ar: "استشارة وسكوب مكتوب" },
      Text: {
        en: "We learn your idea and your customers, then write every screen, feature and a fixed price before you sign.",
        ar: "نفهم فكرتك وعملاءك، ثم نكتب كل شاشة وميزة وسعرًا ثابتًا قبل التوقيع.",
      },
    },
    {
      Title: { en: "Screen design", ar: "تصميم الشاشات" },
      Text: {
        en: "You review and approve the design of every screen before development starts.",
        ar: "تراجع تصميم كل شاشة وتوافق عليه قبل أن تبدأ البرمجة.",
      },
    },
    {
      Title: { en: "Development in milestones", ar: "تطوير على مراحل" },
      Text: {
        en: "At the end of each milestone you test a build on your own phone, and payments follow the milestones.",
        ar: "في نهاية كل مرحلة تجرّب نسخة على هاتفك، والدفعات مرتبطة بالمراحل.",
      },
    },
    {
      Title: { en: "Publishing and upkeep", ar: "النشر والصيانة" },
      Text: {
        en: "We publish on Google Play and the App Store from your accounts, then track crashes and updates after launch.",
        ar: "ننشر التطبيق على Google Play وApp Store من حساباتك، ونتابع الأعطال والتحديثات بعد الإطلاق.",
      },
    },
  ],
  ShowApp: true,
  Guides: [
    "mobile-app-cost-egypt",
    "how-long-to-build-a-mobile-app",
    "mobile-app-or-website",
    "choose-mobile-app-development-company",
    "flutter-vs-react-native",
    "publish-app-google-play-app-store",
    "mobile-app-payment-gateway-egypt",
    "delivery-app-cost-egypt",
    "business-app-features-by-industry",
    "real-estate-app-development",
    "mobile-app-maintenance",
    "mobile-app-security",
  ],
};
