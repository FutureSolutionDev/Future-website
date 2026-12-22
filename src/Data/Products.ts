import type { Lang, TBilingual } from "@/Lib/Seo";
import type { TLinkItem, TScreenCaptions } from "@/Data/Links";

export type TProductStatus = "live" | "beta" | "coming-soon" | "open-source";

export type TProduct = {
  Slug: string;
  Name: string;
  NameAr?: string;
  Status: TProductStatus;
  Stage?: TBilingual;
  Category: TBilingual;
  Tagline: TBilingual;
  Description: TBilingual;
  Audience: TBilingual;
  Features: TBilingual[];
  Stats?: { Value: string; Label: TBilingual }[];
  ImagesFolder?: string;
  Links?: TLinkItem[];
  AppsComingSoon?: boolean;
  InvestorCta?: boolean;
  DemoOnRequest?: boolean;
  Captions?: TScreenCaptions;
  License?: { Name: string; Url: string };
  MetaTitle?: TBilingual;
  Heading?: TBilingual;
  MetaDescription?: TBilingual;
  Problem?: TBilingual;
  Steps?: { Title: TBilingual; Text: TBilingual }[];
  Faqs?: { Question: TBilingual; Answer: TBilingual }[];
  Guide?: string;
};

export const PRODUCTS: TProduct[] = [
  {
    Slug: "nova-crm",
    Name: "Nova CRM",
    Status: "live",
    Category: { en: "White-Label Enterprise CRM", ar: "منصة CRM مؤسسية بهوية العميل (White-Label)" },
    Tagline: {
      en: "The full revenue cycle, from the first call to renewal, in one branded system.",
      ar: "دورة الإيرادات كاملة، من أول مكالمة حتى التجديد، في نظام واحد بهوية شركتك.",
    },
    Description: {
      en: "Nova is a multi-tenant CRM platform serving service businesses in Egypt and Saudi Arabia. It runs the complete revenue pipeline (telesales, sales, contracts, accounts and technical delivery) with role-isolated reports for every department. Each end customer gets a branded self-service portal with live financial reports, documents and real-time support chat.",
      ar: "Nova منصة CRM متعددة المستأجرين تخدم شركات الخدمات في مصر والسعودية. تدير خط الإيرادات الكامل (المبيعات الهاتفية والمبيعات والعقود والحسابات والتسليم التقني) بتقارير معزولة لكل قسم حسب الدور. ويحصل كل عميل نهائي على بوابة خدمة ذاتية بهوية الشركة، فيها تقارير مالية مباشرة ومستندات ومحادثة دعم فورية.",
    },
    Audience: {
      en: "B2B service companies running recurring contracts: agencies, accounting-software vendors and managed services.",
      ar: "شركات الخدمات B2B التي تدير عقودًا دورية: الوكالات وشركات البرمجيات المحاسبية والخدمات المُدارة.",
    },
    Features: [
      {
        en: "Full pipeline: telesales, sales, contracts, accounts, then delivery",
        ar: "خط كامل: المبيعات الهاتفية ثم المبيعات ثم العقود ثم الحسابات ثم التسليم",
      },
      {
        en: "Branded customer portal: subscriptions, documents and live chat",
        ar: "بوابة عملاء بهوية شركتك: الاشتراكات والمستندات والمحادثة المباشرة",
      },
      {
        en: "Live financial reports inside the portal through accounting integration",
        ar: "تقارير مالية مباشرة داخل البوابة عبر التكامل مع نظام المحاسبة",
      },
      {
        en: "Role-isolated analytics: each department sees its own numbers",
        ar: "تحليلات معزولة حسب الدور: يرى كل قسم أرقامه فقط",
      },
      {
        en: "Real-time internal team chat with file sharing and read receipts",
        ar: "محادثة داخلية فورية للفريق بمشاركة الملفات وإشعارات القراءة",
      },
      {
        en: "Multi-branch and multi-tenant: one platform, many brands",
        ar: "متعددة الفروع والمستأجرين: منصة واحدة بهويات متعددة",
      },
      {
        en: "Local payments: Paymob, bank transfer and card gateways",
        ar: "مدفوعات محلية: Paymob والتحويل البنكي وبوابات البطاقات",
      },
    ],
    Stats: [
      { Value: "2", Label: { en: "Markets served: Egypt and KSA", ar: "سوقان: مصر والسعودية" } },
      { Value: "5", Label: { en: "Departments in one pipeline", ar: "أقسام في خط واحد" } },
      { Value: "271", Label: { en: "Automated endpoint tests passing", ar: "اختبارًا آليًا ناجحًا للنظام" } },
    ],
    ImagesFolder: "/Products/nova-crm",
    MetaTitle: { en: "CRM for Service Companies, White-Label | Nova CRM", ar: "نظام CRM لشركات الخدمات بهوية شركتك | Nova CRM" },
    Heading: { en: "White-Label CRM for Service Companies", ar: "نظام CRM لشركات الخدمات بهوية شركتك" },
    MetaDescription: {
      en: "Arabic and English CRM for service companies in Egypt and Saudi Arabia: sales, contracts, accounts, delivery and a branded client portal. Request a demo.",
      ar: "نظام CRM بالعربية والإنجليزية لشركات الخدمات في مصر والسعودية: مبيعات وعقود وحسابات وتسليم، وبوابة عملاء بهوية شركتك. اطلب عرضًا تجريبيًا.",
    },
    Problem: {
      en: "Many service companies on recurring contracts run the cycle across scattered tools: sales in a spreadsheet, contracts somewhere else, accounts in the accounting system, and clients asking about invoices on WhatsApp. Nobody sees the whole picture, and renewals slip.",
      ar: "في كثير من شركات الخدمات التي تعمل بعقود دورية تتوزع الدورة على أدوات متفرقة: المبيعات في ملف، والعقود في مكان آخر، والحسابات في نظام المحاسبة، ويسأل العميل عن فاتورته على واتساب. فلا يرى أحد الصورة كاملة، وتضيع التجديدات.",
    },
    Steps: [
      {
        Title: { en: "Telesales and sales", ar: "المبيعات الهاتفية والمبيعات" },
        Text: {
          en: "A client starts in telesales and moves to sales in one pipeline. Bring your existing clients in from Excel.",
          ar: "يبدأ العميل من المبيعات الهاتفية ثم ينتقل إلى المبيعات في خط واحد، وتستورد عملاءك الحاليين من ملفات Excel.",
        },
      },
      {
        Title: { en: "Contracts and accounts", ar: "العقود والحسابات" },
        Text: {
          en: "An accepted deal becomes a contract, and accounts track payments through Paymob, bank transfer or card gateways.",
          ar: "تتحول الصفقة المقبولة إلى عقد، وتتابع الحسابات المدفوعات عبر Paymob أو التحويل البنكي أو بوابات البطاقات.",
        },
      },
      {
        Title: { en: "Delivery", ar: "التسليم" },
        Text: {
          en: "The technical team takes over delivery, with real-time internal chat and file sharing.",
          ar: "يستلم الفريق التقني التنفيذ، مع محادثة داخلية فورية بمشاركة الملفات.",
        },
      },
      {
        Title: { en: "Client portal", ar: "بوابة العميل" },
        Text: {
          en: "Your client signs in to a portal under your brand to see subscriptions, documents and live financial reports, and to chat with support.",
          ar: "يدخل عميلك بوابة بهوية شركتك يرى فيها اشتراكاته ومستنداته وتقاريره المالية المباشرة، ويتواصل مع الدعم فورًا.",
        },
      },
    ],
    Faqs: [
      {
        Question: { en: "Is Nova CRM available in Arabic?", ar: "هل Nova CRM متاح بالعربي؟" },
        Answer: {
          en: "Yes. The interface is available in Arabic and English.",
          ar: "نعم. الواجهة متاحة بالعربية والإنجليزية.",
        },
      },
      {
        Question: { en: "Can I try it first?", ar: "هل يمكن تجربته قبل الاشتراك؟" },
        Answer: {
          en: "Yes, there is a demo. Request it from the demo button on this page.",
          ar: "نعم، يوجد عرض تجريبي، اطلبه من زر «اطلب عرضًا تجريبيًا» في هذه الصفحة.",
        },
      },
      {
        Question: { en: "Can I move my clients from Excel?", ar: "هل يمكن نقل بيانات العملاء من Excel؟" },
        Answer: {
          en: "Yes. You can import your existing clients from Excel files instead of entering them by hand.",
          ar: "نعم. يمكنك استيراد عملائك الحاليين من ملفات Excel بدل إدخالهم يدويًا.",
        },
      },
      {
        Question: { en: "Will my clients see my brand?", ar: "هل يظهر النظام بهوية شركتي؟" },
        Answer: {
          en: "Yes. Nova is white-label: the client portal carries your brand, and one platform can serve several branches and brands.",
          ar: "نعم. Nova نظام White-Label: بوابة العملاء بهوية شركتك، ومنصة واحدة يمكن أن تخدم أكثر من فرع وأكثر من هوية.",
        },
      },
      {
        Question: { en: "Does each department see everyone's numbers?", ar: "هل يرى كل قسم أرقام الأقسام الأخرى؟" },
        Answer: {
          en: "No. Reports are isolated by role, so each department sees only its own numbers.",
          ar: "لا. التقارير معزولة حسب الدور، فيرى كل قسم أرقامه فقط.",
        },
      },
      {
        Question: { en: "Does it work for companies in Saudi Arabia?", ar: "هل يناسب الشركات في السعودية؟" },
        Answer: {
          en: "Nova serves service companies in Egypt and Saudi Arabia today.",
          ar: "يخدم Nova شركات الخدمات في مصر والسعودية حاليًا.",
        },
      },
    ],
    DemoOnRequest: true,
    Captions: {
      "01-dashboard.webp": { en: "Command dashboard: what needs attention today", ar: "لوحة القيادة: ما يحتاج انتباهك اليوم" },
      "01b-dashboard-charts.webp": { en: "Dashboard: operations, sales, new customers and monthly revenue", ar: "لوحة القيادة: التشغيل والمبيعات والعملاء الجدد والإيرادات الشهرية" },
      "02-customers.webp": { en: "Customers with source, status and owner", ar: "العملاء بمصدرهم وحالتهم والمسؤول عنهم" },
      "03-customer-panel.webp": { en: "Customer profile in a side panel", ar: "ملف العميل في لوحة جانبية" },
      "04-contracts.webp": { en: "Contracts and the position of every month", ar: "العقود وموقف كل شهر" },
      "05-contract-panel.webp": { en: "Contract details: payments, team and status", ar: "تفاصيل العقد: المدفوعات والفريق والحالة" },
      "06-tasks.webp": { en: "Tasks for every contract", ar: "مهام كل عقد" },
      "07-tasks-board.webp": { en: "Tasks board by status", ar: "لوحة المهام حسب الحالة" },
      "08-meetings.webp": { en: "Meetings and their outcomes", ar: "الاجتماعات ونتائجها" },
      "09-meetings-board.webp": { en: "Meetings board by stage", ar: "لوحة الاجتماعات حسب المرحلة" },
      "10-calls.webp": { en: "Telesales call log", ar: "سجل مكالمات المبيعات الهاتفية" },
      "11-telesales-report.webp": { en: "Telesales report: status distribution", ar: "تقرير المبيعات الهاتفية: توزيع الحالات" },
      "12-telesales-daily.webp": { en: "Telesales daily trends", ar: "اتجاهات المبيعات الهاتفية اليومية" },
      "13-telesales-weekly.webp": { en: "Weekly and monthly telesales performance", ar: "أداء المبيعات الهاتفية أسبوعيًا وشهريًا" },
      "14-telesales-quality.webp": { en: "Data quality: missing phones, emails and calls", ar: "جودة البيانات: الهواتف والبريد والمكالمات الناقصة" },
      "15-sales-report.webp": { en: "Sales report: contracts and meetings per customer", ar: "تقرير المبيعات: العقود والاجتماعات لكل عميل" },
      "16-sales-daily.webp": { en: "Sales daily trends", ar: "اتجاهات المبيعات اليومية" },
      "17-sales-weekly.webp": { en: "Weekly and monthly sales performance", ar: "أداء المبيعات أسبوعيًا وشهريًا" },
      "18-revenue.webp": { en: "Revenue report: client stats by month", ar: "تقرير الإيرادات: إحصاءات العملاء شهريًا" },
      "19-revenue-daily.webp": { en: "Daily revenue for every month", ar: "الإيرادات اليومية لكل شهر" },
      "20-accounts-report.webp": { en: "Accounts report: collection and contracts", ar: "تقرير الحسابات: التحصيل والعقود" },
      "21-accounts-alerts.webp": { en: "Overdue payment alerts", ar: "تنبيهات المدفوعات المتأخرة" },
      "22-account-manager-report.webp": { en: "Account manager report", ar: "تقرير مديري الحسابات" },
      "23-account-manager-alerts.webp": { en: "Account manager alerts", ar: "تنبيهات مديري الحسابات" },
      "24-technical-report.webp": { en: "Technical delivery report", ar: "تقرير التسليم التقني" },
      "25-technical-alerts.webp": { en: "Technical delivery alerts", ar: "تنبيهات التسليم التقني" },
      "26-technical-metrics.webp": { en: "Delivery metrics for every employee", ar: "مؤشرات التسليم لكل موظف" },
      "27-chat.webp": { en: "Real-time team chat", ar: "محادثة الفريق الفورية" },
      "28-documents.webp": { en: "Shared documents", ar: "المستندات المشتركة" },
      "29-notes.webp": { en: "Notes with tags and Markdown", ar: "ملاحظات بوسوم وMarkdown" },
      "30-access-manager.webp": { en: "Customer access: API keys and credentials", ar: "وصول العملاء: مفاتيح API وبيانات الدخول" },
      "31-activity-log.webp": { en: "Employee activity log", ar: "سجل نشاط الموظفين" },
      "32-users.webp": { en: "Users and their live status", ar: "المستخدمون وحالتهم المباشرة" },
      "33-roles.webp": { en: "Roles and permissions", ar: "الأدوار والصلاحيات" },
      "34-branches.webp": { en: "Branches with allowed IP addresses", ar: "الفروع وعناوين IP المسموح بها" },
      "35-sections.webp": { en: "Departments and sections", ar: "الأقسام والأقسام الفرعية" },
      "36-packages.webp": { en: "Service packages", ar: "باقات الخدمات" },
      "37-search.webp": { en: "Jump to any page from search", ar: "انتقل إلى أي صفحة من البحث" },
      "38-notifications.webp": { en: "Unread notifications", ar: "الإشعارات غير المقروءة" },
      "39-dark-dashboard.webp": { en: "Dashboard in dark mode", ar: "لوحة القيادة في الوضع الداكن" },
      "40-dark-telesales.webp": { en: "Reports in dark mode", ar: "التقارير في الوضع الداكن" },
      "41-login.webp": { en: "Branded sign-in page", ar: "صفحة دخول بهوية الشركة" },
    },
  },
  {
    Slug: "wa-gateway",
    Name: "WA Gateway",
    Status: "live",
    Category: { en: "WhatsApp Business Gateway", ar: "بوابة واتساب للأعمال" },
    Tagline: {
      en: "Your company's own WhatsApp gateway: OTP codes, notifications and template messages sent through Meta directly, from your server, with no middleman and no monthly fee per message.",
      ar: "بوابة واتساب خاصة بشركتك ترسل أكواد التحقق والإشعارات ورسائل القوالب عبر Meta مباشرة ومن سيرفرك، بلا وسيط ولا اشتراك شهري لكل رسالة.",
    },
    Problem: {
      en: "WA Gateway connects your company's systems to the official WhatsApp from Meta. Your website, app or CRM sends one API request, and the gateway sends the message and tracks it until it is read: OTP codes, order confirmations, appointment reminders and any template Meta has approved.",
      ar: "يربط WA Gateway أنظمة شركتك بواتساب الرسمي من Meta. يرسل موقعك أو تطبيقك أو نظام الـ CRM طلب API واحدًا، وترسل البوابة الرسالة وتتابعها حتى تُقرأ: أكواد OTP، وتأكيد الطلبات، وتذكير المواعيد، وأي قالب وافقت عليه Meta.",
    },
    Description: {
      en: "The gateway runs on your own server, cPanel or VPS. Your data, numbers and tokens stay with you, encrypted, and you pay Meta directly with no middleman.",
      ar: "تعمل البوابة على سيرفرك أنت، سواء cPanel أو VPS. تبقى البيانات والأرقام والـ tokens عندك ومشفّرة، وتدفع لـ Meta مباشرة بلا وسيط.",
    },
    Audience: {
      en: "Companies and development teams with more than one system that needs to send on WhatsApp, who want full control over their data and cost instead of subscribing to a SaaS service.",
      ar: "الشركات وفرق التطوير التي لديها أكثر من نظام يحتاج إلى الإرسال على واتساب، وتريد تحكمًا كاملًا في البيانات والتكلفة بدل الاشتراك في خدمة SaaS.",
    },
    Features: [
      { en: "One API for OTP codes and template messages", ar: "API موحّد لأكواد OTP ورسائل القوالب" },
      { en: "Several WhatsApp accounts and numbers from one dashboard", ar: "عدة حسابات وأرقام واتساب من لوحة واحدة" },
      { en: "Template management, with copying between accounts", ar: "إدارة القوالب، مع إمكانية نسخها بين الحسابات" },
      { en: "Status tracking for every message, with signed callbacks to your systems", ar: "تتبّع حالة كل رسالة، مع callbacks موقّعة لأنظمتك" },
      { en: "Sending limits and a daily budget per message type, with abuse protection", ar: "حدود إرسال وميزانية يومية لكل نوع، مع حماية من إساءة الاستخدام" },
      { en: "Two-step verification, permissions and a full audit log", ar: "تحقق بخطوتين وصلاحيات وسجل تدقيق كامل" },
      { en: "Runs on cPanel or a VPS (PM2), with no Docker and no Redis", ar: "يعمل على cPanel أو VPS (PM2)، بلا Docker ولا Redis" },
    ],
    Stats: [
      { Value: "Graph v27", Label: { en: "Meta Cloud API, directly", ar: "Meta Cloud API مباشرة" } },
      { Value: "2", Label: { en: "Languages: Arabic and English", ar: "لغتان: العربية والإنجليزية" } },
      { Value: "45", Label: { en: "Automated tests", ar: "اختبارًا آليًا" } },
    ],
    ImagesFolder: "/Products/wa-gateway",
    Links: [{ key: "website", url: "https://wa.futuresolutionsdev.com" }],
    MetaTitle: { en: "Self-Hosted WhatsApp Business Gateway | WA Gateway", ar: "بوابة واتساب للأعمال على سيرفرك | WA Gateway" },
    Heading: { en: "A WhatsApp Business Gateway on Your Server", ar: "بوابة واتساب للأعمال على سيرفرك" },
    MetaDescription: {
      en: "Send OTP codes, notifications and template messages on WhatsApp through the Meta Cloud API directly, from your own server, with no middleman. Request a demo.",
      ar: "أرسل أكواد التحقق والإشعارات ورسائل القوالب على واتساب عبر Meta Cloud API مباشرة ومن سيرفرك، بلا وسيط ولا اشتراك شهري. اطلب عرضًا تجريبيًا.",
    },
    Steps: [
      {
        Title: { en: "Connect your number", ar: "اربط رقمك" },
        Text: {
          en: "Add a WhatsApp account from Meta in the dashboard. The illustrated guide walks you through every step.",
          ar: "أضف حساب واتساب من Meta في اللوحة، ويشرح الدليل المصوّر كل خطوة.",
        },
      },
      {
        Title: { en: "Create your templates", ar: "أنشئ قوالبك" },
        Text: {
          en: "OTP, notification and marketing templates, from the dashboard and without opening Meta.",
          ar: "قوالب OTP والإشعارات والتسويق، من اللوحة ودون أن تفتح Meta.",
        },
      },
      {
        Title: { en: "Send from any system", ar: "أرسل من أي نظام" },
        Text: {
          en: "Every app gets its own API key, permissions and limits.",
          ar: "لكل تطبيق مفتاح API وصلاحيات وحدود خاصة به.",
        },
      },
      {
        Title: { en: "Track every message", ar: "تابع كل رسالة" },
        Text: {
          en: "Live status, callbacks to your system and alerts when something goes wrong.",
          ar: "حالة لحظية، وcallbacks لنظامك، وتنبيهات عند حدوث مشكلة.",
        },
      },
    ],
    Faqs: [
      {
        Question: { en: "Do I need a monthly subscription?", ar: "هل أحتاج إلى اشتراك شهري؟" },
        Answer: {
          en: "No. The gateway is installed on your server, and only Meta charges you for messages, on your own card.",
          ar: "لا. تُثبَّت البوابة على سيرفرك، وMeta وحدها هي التي تحاسبك على الرسائل عبر بطاقتك.",
        },
      },
      {
        Question: { en: "Can I send more than OTP codes?", ar: "هل يمكنني إرسال رسائل غير OTP؟" },
        Answer: {
          en: "Yes. Any template Meta has approved: order notifications, appointments, invoices and offers.",
          ar: "نعم. أي قالب وافقت عليه Meta: إشعارات الطلبات والمواعيد والفواتير والعروض.",
        },
      },
      {
        Question: { en: "Where is my data?", ar: "أين تُحفظ بياناتي؟" },
        Answer: {
          en: "On your server. Tokens and codes are encrypted, and OTP codes are never stored.",
          ar: "على سيرفرك. الـ tokens والأكواد مشفّرة، وأكواد OTP لا تُخزَّن إطلاقًا.",
        },
      },
      {
        Question: { en: "Can more than one system send?", ar: "هل يمكن أن يرسل أكثر من نظام؟" },
        Answer: {
          en: "Yes. Every app has its own key, limits and allowed message types.",
          ar: "نعم. لكل تطبيق مفتاحه وحدوده وأنواع الرسائل المسموح له بها.",
        },
      },
      {
        Question: { en: "Do I need a Meta Business account?", ar: "هل أحتاج إلى حساب Meta Business؟" },
        Answer: {
          en: "Yes, and a number that is not registered on the WhatsApp app. The illustrated guide explains the steps.",
          ar: "نعم، ورقم غير مسجّل على تطبيق واتساب. ويشرح الدليل المصوّر الخطوات.",
        },
      },
      {
        Question: { en: "Does it run on shared hosting?", ar: "هل يعمل على استضافة مشتركة؟" },
        Answer: {
          en: "Yes. cPanel with Node.js and PostgreSQL, or any VPS running PM2.",
          ar: "نعم. على cPanel مع Node.js وPostgreSQL، أو على أي VPS يعمل عليه PM2.",
        },
      },
    ],
    DemoOnRequest: true,
    Captions: {
      "01-dashboard.webp": { en: "Overview: today's sends, delivery rate, the queue and account health", ar: "نظرة عامة: إرسال اليوم ونسبة الوصول والطابور وحالة الحسابات" },
      "02-messages.webp": { en: "Every message and its status, with search by number and filters by app and status", ar: "كل رسالة وحالتها، مع البحث بالرقم والتصفية بالتطبيق والحالة" },
      "03-message-details.webp": { en: "A message's path from request to read, and the callbacks to the app", ar: "مسار الرسالة من الطلب حتى القراءة، والـ callbacks إلى التطبيق" },
      "04-test-send.webp": { en: "Test send from the dashboard", ar: "إرسال تجريبي من اللوحة" },
      "05-accounts.webp": { en: "WhatsApp accounts: quality, sending limit, health check and number registration", ar: "حسابات واتساب: الجودة وحد الإرسال والفحص وتسجيل الرقم" },
      "06-account-add.webp": { en: "Connecting a new account, with a link to the illustrated guide", ar: "ربط حساب جديد، مع رابط لدليل الربط المصوّر" },
      "07-templates.webp": { en: "All templates from every account and their status at Meta", ar: "كل القوالب من كل الحسابات وحالتها لدى Meta" },
      "08-template-preview.webp": { en: "Template preview as it will appear on WhatsApp", ar: "معاينة القالب كما سيظهر على واتساب" },
      "09-template-editor.webp": { en: "Creating a template with a live preview", ar: "إنشاء قالب بمعاينة مباشرة" },
      "10-apps.webp": { en: "The apps that send through the gateway, and their API keys", ar: "التطبيقات التي ترسل عبر البوابة، ومفاتيح الـ API" },
      "11-app-details.webp": { en: "Each app's permissions: account, default template, callback and sending limit", ar: "صلاحيات كل تطبيق: الحساب والقالب الافتراضي والـ callback وحد الإرسال" },
      "12-webhook-log.webp": { en: "Raw webhook log from Meta and its processing status", ar: "سجل الـ webhooks الخام من Meta وحالة معالجتها" },
      "13-inbound.webp": { en: "Incoming messages from customers", ar: "الرسائل الواردة من العملاء" },
      "14-audit.webp": { en: "Audit log: who did what and when", ar: "سجل التدقيق: من فعل ماذا ومتى" },
      "15-settings.webp": { en: "Operating settings, limits and alerts from the dashboard", ar: "إعدادات التشغيل والحدود والتنبيهات من اللوحة" },
      "16-users.webp": { en: "Users and permissions (owner, admin and viewer)", ar: "المستخدمون والصلاحيات (owner وadmin وviewer)" },
      "17-profile.webp": { en: "Profile and two-step verification", ar: "الملف الشخصي والتحقق بخطوتين" },
      "18-login.webp": { en: "Sign-in", ar: "تسجيل الدخول" },
      "19-guide.webp": { en: "The illustrated connection guide for the client", ar: "دليل الربط المصوّر للعميل" },
      "20-dashboard-light.webp": { en: "Overview in light mode", ar: "النظرة العامة في الوضع الفاتح" },
      "21-messages-light.webp": { en: "Messages in light mode", ar: "الرسائل في الوضع الفاتح" },
      "22-accounts-light.webp": { en: "WhatsApp accounts in light mode", ar: "حسابات واتساب في الوضع الفاتح" },
      "23-templates-light.webp": { en: "Templates in light mode", ar: "القوالب في الوضع الفاتح" },
      "24-template-editor-light.webp": { en: "Template editor in light mode", ar: "محرر القوالب في الوضع الفاتح" },
      "25-login-light.webp": { en: "Sign-in in light mode", ar: "تسجيل الدخول في الوضع الفاتح" },
      "26-dashboard-en.webp": { en: "Overview in English", ar: "النظرة العامة بالإنجليزية" },
      "27-messages-en.webp": { en: "Messages in English", ar: "الرسائل بالإنجليزية" },
      "28-message-details-en.webp": { en: "Message details in English", ar: "تفاصيل الرسالة بالإنجليزية" },
      "29-templates-en.webp": { en: "Templates in English", ar: "القوالب بالإنجليزية" },
      "30-template-preview-en.webp": { en: "Template preview in English", ar: "معاينة القالب بالإنجليزية" },
      "31-apps-en.webp": { en: "Apps in English", ar: "التطبيقات بالإنجليزية" },
      "32-guide-en.webp": { en: "Connection guide in English", ar: "دليل الربط بالإنجليزية" },
      "33-login-en.webp": { en: "Sign-in in English", ar: "تسجيل الدخول بالإنجليزية" },
      "34-dashboard-mobile.webp": { en: "Overview on mobile", ar: "النظرة العامة على الموبايل" },
      "35-messages-mobile.webp": { en: "Messages on mobile", ar: "الرسائل على الموبايل" },
      "36-login-mobile.webp": { en: "Sign-in on mobile", ar: "تسجيل الدخول على الموبايل" },
      "37-guide-mobile.webp": { en: "Connection guide on mobile", ar: "دليل الربط على الموبايل" },
    },
  },
  {
    Slug: "bunxray",
    Name: "BunXRay",
    NameAr: "ثاقب",
    Status: "beta",
    Stage: { en: "Free, invite-only beta", ar: "نسخة تجريبية مجانية بالدعوة" },
    Category: { en: "AI Security Testing", ar: "اختبار أمني بالذكاء الاصطناعي" },
    Tagline: {
      en: "Watch a team of AI specialists test your site's security, step by step.",
      ar: "شاهد فريقًا من متخصصي الذكاء الاصطناعي يختبر أمان موقعك خطوة بخطوة.",
    },
    Description: {
      en: "BunXRay tests your real site the way an attacker would. A team of AI specialists, each able to run on a different model, maps your pages and endpoints, argues out a plan in a shared room, then tries it with real requests while you watch every message and every request as it happens. A different specialist re-checks each finding against its evidence before it reaches you, and the report shows the plans tried, the evidence and the model behind each finding.",
      ar: "يختبر ثاقب موقعك الحقيقي كما يفعل المهاجم. فريق من متخصصي الذكاء الاصطناعي، يستطيع كل منهم العمل على نموذج مختلف، يرسم خريطة صفحاتك ونقاط الاتصال، ويتناقش في خطة داخل غرفة مشتركة، ثم ينفذها بطلبات حقيقية بينما تتابع كل رسالة وكل طلب لحظة بلحظة. ويعيد متخصص آخر فحص كل نتيجة مقابل دليلها قبل أن تصلك، ويعرض التقرير الخطط التي جُرّبت والأدلة والنموذج الذي يقف وراء كل نتيجة.",
    },
    Audience: {
      en: "Teams and founders who own a web app and want to find the logic flaws a fixed scanner misses.",
      ar: "الفرق وأصحاب المنتجات الذين يملكون تطبيق ويب ويريدون اكتشاف ثغرات المنطق التي لا تلتقطها أدوات الفحص التقليدية.",
    },
    Features: [
      { en: "Recon first: the team maps your pages, forms and endpoints before any attack", ar: "الاستطلاع أولًا: يرسم الفريق خريطة الصفحات والنماذج ونقاط الاتصال قبل أي هجوم" },
      { en: "Specialists argue out the plan in a shared room you can read live", ar: "يتناقش المتخصصون في الخطة داخل غرفة مشتركة تقرؤها مباشرة" },
      { en: "Live execution on your real site: see every request and response, then pause, steer or stop", ar: "تنفيذ مباشر على موقعك: ترى كل طلب ورده، وتستطيع الإيقاف أو التوجيه في أي لحظة" },
      { en: "Every finding is re-checked by a different specialist against its evidence", ar: "يعيد متخصص آخر فحص كل نتيجة مقابل دليلها قبل اعتمادها" },
      { en: "A team you shape: add your own specialists, roles and models", ar: "فريق تشكّله بنفسك: أضف متخصصيك وأدوارهم ونماذجهم" },
      { en: "Deeper mode with two test accounts proves authorization flaws, such as one customer reaching another's data", ar: "وضع أعمق بحسابين تجريبيين يثبت ثغرات الصلاحيات، مثل وصول عميل إلى بيانات عميل آخر" },
      { en: "No login to your site required for the default external scan", ar: "لا يحتاج الفحص الخارجي الافتراضي إلى تسجيل دخول في موقعك" },
    ],
    ImagesFolder: "/Products/bunxray",
    Links: [
      { key: "website", url: "https://bunxray.com", label: { en: "Request an invite", ar: "اطلب دعوة" } },
      { key: "x", url: "https://x.com/BunXRay" },
    ],
    Captions: {
      "01-login.webp": { en: "Sign-in, fully in Arabic or English", ar: "تسجيل الدخول بالعربية أو الإنجليزية" },
      "02-team-room.webp": {
        en: "The team room: specialists plan and test live (findings hidden)",
        ar: "غرفة الفريق: المتخصصون يخططون ويختبرون مباشرة (النتائج مخفية)",
      },
      "03-ai-team.webp": { en: "The AI specialists, each with a role and a model", ar: "متخصصو الذكاء الاصطناعي، لكل منهم دور ونموذج" },
      "04-tools.webp": { en: "Tools the team calls when it needs them", ar: "الأدوات التي يستدعيها الفريق عند الحاجة" },
    },
  },
  {
    Slug: "internet-monitor",
    Name: "Internet Monitor",
    Status: "open-source",
    Stage: { en: "Free for home and work · Elastic License 2.0", ar: "مجاني للبيت والعمل · Elastic License 2.0" },
    Category: { en: "Free app for Windows, Mac and Linux", ar: "تطبيق مجاني لأنظمة Windows وMac وLinux" },
    Tagline: {
      en: "Document every internet outage, and complain to your provider with proof.",
      ar: "وثّق كل انقطاع في الإنترنت، واشتكِ لشركة الإنترنت بدليل.",
    },
    Description: {
      en: "Internet Monitor quietly watches your home internet. Every time it drops or slows down, it records when, for how long and why, then turns the record into proof you can send to your provider. It runs on Windows, Mac and Linux, needs no account and keeps your data on your own computer. Our team built it and published its code for everyone as a contribution to the community.",
      ar: "يراقب «مراقب الإنترنت» اتصال المنزل بهدوء. كلما انقطع الإنترنت أو أبطأ، يسجّل متى حدث ذلك وكم استمر ولماذا، ثم يحوّل السجل إلى دليل ترسله لشركة الإنترنت. يعمل على Windows وMac وLinux دون حساب، وتبقى بياناتك على جهازك. طوّره فريقنا ونشر كوده للجميع مساهمةً منا في المجتمع.",
    },
    Audience: {
      en: "Anyone who pays for an internet line and wants evidence when it fails: households, freelancers and small offices.",
      ar: "كل من يدفع مقابل خط إنترنت ويريد دليلًا عندما يتعطل: الأسر والمستقلون والمكاتب الصغيرة.",
    },
    Features: [
      { en: "Every outage written down: exact start, duration and which part failed, even short drops", ar: "كل انقطاع مسجّل: وقت البداية بالضبط والمدة والجزء الذي تعطل، حتى الانقطاعات القصيرة" },
      { en: "Tells you whether the problem is your router or your provider", ar: "يحدد إن كانت المشكلة في الراوتر عندك أم عند شركة الإنترنت" },
      { en: "A complaint text built from your measurements in one click, with an evidence file", ar: "نص شكوى جاهز بضغطة واحدة مبني على قياساتك، مع ملف إثبات" },
      { en: "Scheduled speed tests compared with the speed in your contract", ar: "اختبارات سرعة مجدولة تقارنها بالسرعة المذكورة في عقدك" },
      { en: "A monthly PDF report and complaint tracking with the provider's deadline", ar: "تقرير شهري بصيغة PDF، ومتابعة للشكاوى ومهلة رد الشركة" },
      { en: "No account, no ads, no tracking: your data stays on your computer", ar: "دون حساب أو إعلانات أو تتبّع، وبياناتك تبقى على جهازك" },
      { en: "Available in Arabic, English, French, Turkish and Urdu", ar: "متاح بالعربية والإنجليزية والفرنسية والتركية والأردية" },
    ],
    Stats: [
      { Value: "3", Label: { en: "Platforms: Windows, Mac and Linux", ar: "أنظمة: Windows وMac وLinux" } },
      { Value: "5", Label: { en: "Interface languages", ar: "لغات للواجهة" } },
      { Value: "0", Label: { en: "Accounts, ads or trackers", ar: "حسابات أو إعلانات أو تتبّع" } },
    ],
    ImagesFolder: "/Products/internet-monitor",
    Links: [
      { key: "website", url: "https://khaymah.github.io/internet-monitor/", label: { en: "Download the app", ar: "حمّل التطبيق" } },
      { key: "github", url: "https://github.com/Khaymah/internet-monitor", label: { en: "Source code on GitHub", ar: "الكود على GitHub" } },
    ],
    License: { Name: "Elastic License 2.0", Url: "https://github.com/Khaymah/internet-monitor/blob/master/LICENSE" },
    Captions: {
      "01-overview.webp": { en: "Dashboard: connection status, response time and outage timeline", ar: "لوحة المتابعة: حالة الاتصال وزمن الاستجابة وخط الانقطاعات" },
      "02-complaints.webp": { en: "Complaints, the provider's deadline and the proof for each", ar: "الشكاوى ومهلة الشركة والإثبات لكل شكوى" },
      "03-report.webp": { en: "A monthly report you can save as PDF", ar: "التقرير الشهري بصيغة PDF" },
      "04-history.webp": { en: "Every outage of the day with its time, length and cause", ar: "انقطاعات اليوم بوقتها ومدتها وسببها" },
      "05-home.webp": { en: "The app website", ar: "موقع التطبيق" },
    },
  },
  {
    Slug: "est8core",
    Name: "Est8Core",
    Status: "live",
    Category: { en: "Real Estate Brokerage CRM", ar: "نظام CRM لشركات الوساطة العقارية" },
    Tagline: {
      en: "From lead to closed deal, with commissions, installments and approvals included.",
      ar: "من العميل المحتمل حتى إقفال الصفقة، بالعمولات والأقساط والموافقات.",
    },
    Description: {
      en: "Est8Core is a CRM built specifically for real estate brokerages and individual brokers. Leads are captured and assigned automatically, properties are managed as branch inventory with public listing pages, and deals close through a real workflow: commission splits between agency and agent, installment schedules and manager approvals above your thresholds. All of it is multi-tenant with a full team hierarchy.",
      ar: "Est8Core نظام CRM مبني خصيصًا لشركات الوساطة العقارية والوسطاء الأفراد. يُسجَّل العملاء المحتملون ويُوزَّعون تلقائيًا، وتُدار العقارات كمخزون لفروعك مع صفحات نشر عامة، وتُقفل الصفقات بسير عمل حقيقي: تقسيم العمولات بين الشركة والوكيل، وجداول الأقساط، وموافقات المدير فوق الحدود التي تحددها. وكل ذلك بنظام متعدد المستأجرين وهيكل فرق كامل.",
    },
    Audience: {
      en: "Real estate brokerage companies (branches, teams and roles) and individual brokers.",
      ar: "شركات الوساطة العقارية (الفروع والفرق والأدوار) والوسطاء الأفراد.",
    },
    Features: [
      {
        en: "Lead capture with automatic assignment and follow-up tracking",
        ar: "تسجيل العملاء المحتملين مع توزيع تلقائي وتتبع للمتابعات",
      },
      {
        en: "Deal workflow: commission split, co-broke and agent share, calculated automatically on close",
        ar: "صفقات بعمولة مقسّمة بين الشركة والوكيل والوسيط المشارك، تُحسب تلقائيًا عند الإقفال",
      },
      {
        en: "Installment schedules per deal with paid tracking and alerts",
        ar: "جداول أقساط لكل صفقة مع تتبع السداد والتنبيهات",
      },
      {
        en: "Manager approval gates for deals above your thresholds",
        ar: "موافقات إدارية إلزامية للصفقات التي تتجاوز الحد الذي تحدده",
      },
      {
        en: "Property inventory per branch and public listing pages with clean URLs",
        ar: "مخزون عقارات لكل فرع وصفحات نشر عامة بروابط واضحة",
      },
      {
        en: "Full hierarchy: branches, teams and granular role permissions",
        ar: "هيكل كامل: فروع وفرق وصلاحيات دقيقة لكل دور",
      },
      {
        en: "Real-time notifications the moment a lead or deal moves",
        ar: "إشعارات فورية بمجرد تحرك عميل محتمل أو صفقة",
      },
    ],
    ImagesFolder: "/Products/est8core",
    Links: [{ key: "website", url: "https://demo.est8core.com", label: { en: "Free 7-day trial", ar: "جرّبه مجانًا 7 أيام" } }],
    DemoOnRequest: false,
    InvestorCta: false,
    Captions: {
      "01-dashboard.webp": { en: "Dashboard with yearly performance", ar: "لوحة التحكم وأداء السنة" },
      "02-leads-board.webp": { en: "Leads board by stage", ar: "لوحة العملاء المحتملين حسب المرحلة" },
      "03-properties.webp": { en: "Property inventory", ar: "مخزون العقارات" },
      "04-deals-pipeline.webp": { en: "Deals pipeline and win rate", ar: "مسار الصفقات ومعدل الفوز" },
      "05-deal-detail.webp": { en: "Deal details and approval stages", ar: "تفاصيل الصفقة ومراحل الموافقة" },
      "06-reports.webp": { en: "Conversion funnel report", ar: "تقرير مسار تحويل العملاء" },
      "07-team-branches.webp": { en: "Teams and branches", ar: "الفرق والفروع" },
      "08-my-workspace.webp": { en: "Each agent's workspace", ar: "مساحة عمل كل وكيل" },
      "09-white-label-login.webp": { en: "Login under the brokerage's own brand", ar: "تسجيل الدخول بهوية شركة الوساطة" },
    },
    MetaTitle: { en: "Real Estate CRM for Brokerages | Est8Core", ar: "برنامج CRM عقاري لشركات الوساطة | Est8Core" },
    Heading: { en: "Real Estate CRM for Brokerages", ar: "برنامج CRM عقاري لشركات الوساطة" },
    MetaDescription: {
      en: "Real estate CRM in Arabic and English for brokerages: lead assignment, commission splits, installment schedules and manager approvals. Free 7-day trial.",
      ar: "برنامج CRM عقاري بالعربية والإنجليزية لشركات الوساطة: توزيع العملاء المحتملين وتقسيم العمولات وجداول الأقساط وموافقات المدير. جرّبه مجانًا 7 أيام.",
    },
    Problem: {
      en: "In most brokerages a lead arrives on WhatsApp, gets copied into an Excel sheet and the commission is worked out by hand at the end of the month. Leads go cold without follow-up, and the agent's numbers never match management's.",
      ar: "في أغلب شركات الوساطة يصل العميل المحتمل على واتساب، ثم يُنسخ إلى ملف Excel، وتُحسب العمولة يدويًا في آخر الشهر. فيضيع عملاء بلا متابعة، ولا تتطابق أرقام الوكيل مع أرقام الإدارة.",
    },
    Steps: [
      {
        Title: { en: "Capture and assign", ar: "تسجيل العميل وتوزيعه" },
        Text: {
          en: "Every lead is recorded and assigned to an agent automatically. Bring your existing data in from Excel instead of typing it again.",
          ar: "يُسجَّل كل عميل محتمل ويُوزَّع على وكيل تلقائيًا، وتستورد بياناتك الحالية من ملفات Excel بدل إدخالها من جديد.",
        },
      },
      {
        Title: { en: "Follow up", ar: "المتابعة" },
        Text: {
          en: "A board for every stage, a workspace for each agent and an instant notification the moment a lead or deal moves.",
          ar: "لوحة لكل مرحلة، ومساحة عمل لكل وكيل، وإشعار فوري بمجرد تحرك عميل محتمل أو صفقة.",
        },
      },
      {
        Title: { en: "Close the deal", ar: "إقفال الصفقة" },
        Text: {
          en: "The commission is split between the agency, the agent and any co-broker automatically on close, with an installment schedule and payment tracking.",
          ar: "تُقسَّم العمولة بين الشركة والوكيل والوسيط المشارك تلقائيًا عند الإقفال، مع جدول أقساط وتتبع للسداد.",
        },
      },
      {
        Title: { en: "Approve and report", ar: "الموافقة والتقارير" },
        Text: {
          en: "Deals above your threshold wait for a manager's approval, and reports show the conversion funnel and win rate.",
          ar: "الصفقات التي تتجاوز الحد الذي تحدده تنتظر موافقة المدير، والتقارير توضح مسار تحويل العملاء ومعدل الفوز.",
        },
      },
    ],
    Faqs: [
      {
        Question: { en: "Is Est8Core available in Arabic?", ar: "هل Est8Core برنامج CRM عقاري بالعربي؟" },
        Answer: {
          en: "Yes. The interface is available in Arabic and English, so management and agents can each work in the language they prefer.",
          ar: "نعم. الواجهة متاحة بالعربية والإنجليزية، فيعمل كل من الإدارة والوكلاء باللغة التي يفضلها.",
        },
      },
      {
        Question: { en: "Is there a free trial?", ar: "هل توجد تجربة مجانية؟" },
        Answer: {
          en: "Yes, a free 7-day trial. Start it from the trial button on this page.",
          ar: "نعم، تجربة مجانية لمدة 7 أيام، تبدأها من زر التجربة في هذه الصفحة.",
        },
      },
      {
        Question: { en: "Can I move my clients from Excel?", ar: "هل يمكن نقل بيانات العملاء من Excel؟" },
        Answer: {
          en: "Yes. You can import your existing data from Excel files instead of entering it by hand.",
          ar: "نعم. يمكنك استيراد بياناتك الحالية من ملفات Excel بدل إدخالها يدويًا.",
        },
      },
      {
        Question: { en: "How are broker commissions calculated?", ar: "كيف تُحسب عمولات الوسطاء؟" },
        Answer: {
          en: "When a deal closes, the commission is split automatically between the agency, the agent and any co-broker, and deals above your threshold go to a manager for approval first.",
          ar: "عند إقفال الصفقة تُقسَّم العمولة تلقائيًا بين الشركة والوكيل والوسيط المشارك، والصفقات التي تتجاوز الحد الذي تحدده تمر أولًا على موافقة المدير.",
        },
      },
      {
        Question: { en: "Does it work for a brokerage with several branches?", ar: "هل يناسب شركة وساطة لها أكثر من فرع؟" },
        Answer: {
          en: "Yes. Branches, teams and role permissions are built in, and each branch has its own property inventory and public listing pages.",
          ar: "نعم. الفروع والفرق وصلاحيات كل دور موجودة في النظام، ولكل فرع مخزون عقارات وصفحات نشر عامة خاصة به.",
        },
      },
    ],
    Guide: "real-estate-crm-system",
  },
  {
    Slug: "smartestprop",
    Name: "SmartestProp",
    Status: "coming-soon",
    Stage: {
      en: "Private beta running, early access open",
      ar: "نسخة تجريبية خاصة تعمل الآن، والتسجيل المبكر مفتوح",
    },
    Category: { en: "AI Assistant for Real Estate", ar: "مساعد ذكاء اصطناعي للعقارات" },
    Tagline: {
      en: "Your branded AI agent answers every property inquiry and hands you a qualified lead.",
      ar: "مساعد ذكاء اصطناعي بهويتك يرد على كل استفسار عقاري، ويسلّمك عميلًا مؤهلًا وجاهزًا.",
    },
    Description: {
      en: "SmartestProp gives real estate companies a white-label AI assistant on their website, WhatsApp and Telegram. It understands property requests in any language ('3 bedrooms in New Cairo under 5M'), searches live inventory, replies with curated recommendations and payment plans, and captures the lead, scored and ready for your sales team. Train it on your own projects, brand it as your own and never miss an inquiry again.",
      ar: "يمنح SmartestProp شركات العقارات مساعد ذكاء اصطناعي بهويتها على موقعها وواتساب وتيليجرام. يفهم طلب العميل بأي لغة («3 غرف في القاهرة الجديدة بأقل من 5 ملايين»)، ويبحث في المخزون المباشر، ويرد بترشيحات منسقة مع خطط السداد، ويسجّل العميل المحتمل مُقيّمًا وجاهزًا لفريق مبيعاتك. درّبه على مشاريعك، واجعله بهويتك، ولن يفوتك أي استفسار بعد اليوم.",
    },
    Audience: {
      en: "Brokerages, developers and property portals in Egypt and the Gulf.",
      ar: "شركات الوساطة والمطورون العقاريون والبوابات العقارية في مصر والخليج.",
    },
    Features: [
      {
        en: "One AI assistant on three channels: website widget, WhatsApp and Telegram",
        ar: "مساعد واحد على ثلاث قنوات: أداة الموقع وواتساب وتيليجرام",
      },
      {
        en: "Understands natural requests in Arabic, English and more",
        ar: "يفهم الطلبات الطبيعية بالعربية والإنجليزية ولغات أخرى",
      },
      {
        en: "Searches live inventory and replies with curated matches and payment plans",
        ar: "يبحث في المخزون المباشر ويرد بترشيحات منسقة وخطط سداد",
      },
      {
        en: "Captures and scores every lead, handed to sales ready to close",
        ar: "يسجّل كل عميل محتمل ويقيّمه، ثم يسلّمه للمبيعات جاهزًا للإقفال",
      },
      {
        en: "Custom persona builder: your name, your tone, your knowledge base",
        ar: "ابنِ شخصية مساعدك: اسمه وأسلوبه وقاعدة معرفته من ملفاتك",
      },
      {
        en: "Fully white-label: your logo, your colors, your domain",
        ar: "بهويتك بالكامل: شعار شركتك وألوانها ونطاقها",
      },
      {
        en: "Usage-based credits, or bring your own AI keys to cut costs",
        ar: "استهلاك بنظام الرصيد، أو اربط مفاتيح الذكاء الاصطناعي الخاصة بك لتقليل التكلفة",
      },
    ],
    ImagesFolder: "/Products/smartestprop",
    InvestorCta: true,
  },
];

export function IsAvailable(Product: TProduct): boolean {
  return Product.Status !== "coming-soon";
}

export function ProductName(Product: TProduct, Language: Lang): string {
  return Language === "ar" && Product.NameAr ? Product.NameAr : Product.Name;
}

export function StatusLabel(Product: TProduct, Copy: { Live: string; Beta: string; ComingSoon: string; OpenCode: string }): string {
  if (Product.Status === "live") return Copy.Live;
  if (Product.Status === "beta") return Copy.Beta;
  if (Product.Status === "open-source") return Copy.OpenCode;
  return Copy.ComingSoon;
}

export function GetProductBySlug(Slug: string): TProduct | undefined {
  return PRODUCTS.find((Product) => Product.Slug === Slug);
}
