import type { TIconName } from "@/Components/Common/Icon";
import type { TWorkKind } from "@/Lib/Resolve";
import type { TBilingual } from "@/Lib/Seo";

export type TIndustryLink = { Kind: TWorkKind; Slug: string };

export type TIndustry = {
  Slug: string;
  Icon: TIconName;
  Title: TBilingual;
  Content: TBilingual;
  Points: TBilingual[];
  Link?: TIndustryLink;
  Proofs?: TIndustryLink[];
};

export const FEATURED_INDUSTRY: TIndustry = {
  Slug: "real-estate",
  Icon: "Building",
  Title: { en: "Real Estate", ar: "العقارات" },
  Content: {
    en: "Our deepest sector. We built the platforms brokers use every day: live developer prices and payment plans, brokerage CRMs with commissions and approvals, and buyer portals with mobile apps.",
    ar: "أعمق قطاع لدينا. بنينا المنصات التي يستخدمها الوسطاء يوميًا: أسعار المطورين وأنظمة السداد المحدّثة، وأنظمة CRM لشركات الوساطة بالعمولات والموافقات، وبوابات للمشترين مع تطبيقات موبايل.",
  },
  Points: [
    { en: "Live prices, payment plans and ROI calculators", ar: "أسعار محدّثة وأنظمة سداد وحاسبات عائد" },
    { en: "Brokerage CRM with commissions and approvals", ar: "CRM للوساطة بالعمولات والموافقات" },
    { en: "Buyer portals, listings and mobile apps", ar: "بوابات للمشترين وصفحات عرض وتطبيقات موبايل" },
    { en: "AI assistants that qualify property inquiries", ar: "مساعدات ذكية تؤهل الاستفسارات العقارية" },
  ],
  Proofs: [
    { Kind: "project", Slug: "master-v" },
    { Kind: "project", Slug: "adham-fathallah" },
    { Kind: "product", Slug: "est8core" },
    { Kind: "product", Slug: "smartestprop" },
  ],
};

export const INDUSTRIES: TIndustry[] = [
  {
    Slug: "e-commerce-solutions",
    Icon: "ShoppingCart",
    Title: { en: "E-Commerce", ar: "التجارة الإلكترونية" },
    Content: {
      en: "We build an online store that sells while you sleep: it takes payments, manages stock and wins back abandoned carts.",
      ar: "نبني لك متجرًا إلكترونيًا يبيع وأنت نائم: يستقبل المدفوعات، ويدير المخزون، ويعيد العميل الذي ترك السلة.",
    },
    Points: [
      { en: "Secure checkout with cards and wallets", ar: "دفع آمن بالبطاقات والمحافظ" },
      { en: "Inventory, orders and automatic invoices", ar: "مخزون وطلبات وفواتير تلقائية" },
      { en: "Coupons and abandoned cart recovery", ar: "كوبونات واسترجاع السلات المتروكة" },
    ],
    Link: { Kind: "article", Slug: "e-commerce-solutions" },
  },
  {
    Slug: "fintech-solutions",
    Icon: "Wallet",
    Title: { en: "FinTech", ar: "التقنية المالية" },
    Content: {
      en: "We build financial software where every transaction is recorded, encrypted and auditable.",
      ar: "نبرمج أنظمة مالية تُسجَّل فيها كل عملية وتُشفَّر وتكون قابلة للتدقيق.",
    },
    Points: [
      { en: "Encrypted transactions and two-factor login", ar: "عمليات مشفرة وتحقق ثنائي" },
      { en: "Installment, wallet and payment gateway integration", ar: "ربط أنظمة الأقساط والمحافظ وبوابات الدفع" },
      { en: "Complete audit logs for every action", ar: "سجلات تدقيق كاملة لكل حركة" },
    ],
    Link: { Kind: "article", Slug: "fintech-solutions" },
  },
  {
    Slug: "healthcare-solutions",
    Icon: "Stethoscope",
    Title: { en: "Clinics and Medical Centers", ar: "العيادات والمراكز الطبية" },
    Content: {
      en: "Booking and patient record software for clinics and medical centers, built to respect patients' time and the privacy of their records.",
      ar: "أنظمة حجز وملفات مرضى للعيادات والمراكز الطبية، تحترم وقت المريض وخصوصية ملفه.",
    },
    Points: [
      { en: "Online booking with reminders", ar: "حجز إلكتروني مع تذكيرات" },
      { en: "Secure electronic patient records", ar: "ملفات مرضى إلكترونية آمنة" },
      { en: "Built-in video consultation feature", ar: "خاصية الاستشارة بالفيديو داخل النظام" },
    ],
    Link: { Kind: "article", Slug: "healthcare-solutions" },
  },
  {
    Slug: "education",
    Icon: "GraduationCap",
    Title: { en: "Education", ar: "التعليم" },
    Content: {
      en: "We build learning platforms for schools, centers and course creators, with content, exams and payments in one place.",
      ar: "نبني منصات تعليمية للمدارس والمراكز وصناع الكورسات، تجمع المحتوى والاختبارات والمدفوعات في مكان واحد.",
    },
    Points: [
      { en: "Course, live class and recorded lesson management", ar: "إدارة الكورسات والحصص المباشرة والدروس المسجلة" },
      { en: "Online exams, grades and certificates", ar: "اختبارات ودرجات وشهادات إلكترونية" },
      { en: "Paid subscriptions and content protection", ar: "اشتراكات مدفوعة وحماية للمحتوى" },
    ],
  },
  {
    Slug: "restaurants",
    Icon: "UtensilsCrossed",
    Title: { en: "Restaurants and Cafes", ar: "المطاعم والكافيهات" },
    Content: {
      en: "We build your own ordering channel and digital menu, so you keep the margin that delivery apps take.",
      ar: "نبني لمطعمك قناة طلب خاصة به ومنيو رقميًا، فتحتفظ بالهامش الذي تأخذه تطبيقات التوصيل.",
    },
    Points: [
      { en: "QR menus and direct online ordering", ar: "منيو QR وطلب مباشر أونلاين" },
      { en: "Order screens for the kitchen and branches", ar: "شاشات طلبات للمطبخ والفروع" },
      { en: "Built-in loyalty points and offers", ar: "برنامج نقاط ولاء وعروض داخل النظام" },
    ],
  },
  {
    Slug: "logistics",
    Icon: "Truck",
    Title: { en: "Shipping and Delivery Companies", ar: "شركات الشحن والتوصيل" },
    Content: {
      en: "Software that tracks shipments, drivers and warehouses live and keeps customers informed at every step.",
      ar: "نظام يتابع الشحنات والمناديب والمخازن لحظة بلحظة، ويبلغ العميل في كل خطوة.",
    },
    Points: [
      { en: "Live tracking and proof of delivery", ar: "تتبع مباشر وإثبات تسليم" },
      { en: "Driver apps that work offline", ar: "تطبيقات مناديب تعمل دون إنترنت" },
      { en: "Warehouse and route management dashboard", ar: "لوحة لإدارة المخازن وخطوط السير" },
    ],
  },
  {
    Slug: "tourism",
    Icon: "Plane",
    Title: { en: "Travel Companies and Hotels", ar: "شركات السياحة والفنادق" },
    Content: {
      en: "A direct booking engine for trips, rooms and experiences on your own website, without paying commission on every guest.",
      ar: "محرك حجز مباشر للرحلات والغرف والتجارب على موقعك، دون دفع عمولة على كل نزيل.",
    },
    Points: [
      { en: "Booking engine with availability and pricing", ar: "محرك حجز بالتوافر والأسعار" },
      { en: "Multi-currency and multi-language", ar: "تعدد العملات واللغات" },
      { en: "Automated guest messages and review collection", ar: "رسائل تلقائية للنزلاء وجمع للتقييمات" },
    ],
  },
  {
    Slug: "hr",
    Icon: "Users",
    Title: { en: "HR and Recruitment Systems", ar: "أنظمة الموارد البشرية والتوظيف" },
    Content: {
      en: "One system for attendance, payroll and hiring instead of spreadsheets.",
      ar: "نظام واحد لإدارة الحضور والرواتب والتوظيف بدل الجداول.",
    },
    Points: [
      { en: "Attendance, leave and payroll", ar: "الحضور والإجازات والرواتب" },
      { en: "Job posts and applicant tracking", ar: "نشر الوظائف ومتابعة المتقدمين" },
      { en: "Employee self-service portal", ar: "بوابة خدمة ذاتية للموظفين" },
    ],
  },
  {
    Slug: "agencies",
    Icon: "Megaphone",
    Title: { en: "Marketing and Service Agencies", ar: "وكالات التسويق والخدمات" },
    Content: {
      en: "One system for clients, projects and approvals, so agreements never get lost in WhatsApp.",
      ar: "نظام يجمع العملاء والمشاريع والموافقات في مكان واحد، فلا تضيع الاتفاقات في واتساب.",
    },
    Points: [
      { en: "Client CRM and project tracking", ar: "CRM للعملاء ومتابعة المشاريع" },
      { en: "Client approval portal and content calendar", ar: "بوابة لموافقات العملاء وتقويم للمحتوى" },
      { en: "Time tracking and invoice generation", ar: "تسجيل ساعات العمل وإصدار الفواتير" },
    ],
  },
  {
    Slug: "wellness",
    Icon: "Dumbbell",
    Title: { en: "Salons, Beauty Clinics and Gyms", ar: "الصالونات ومراكز التجميل والجيمات" },
    Content: {
      en: "Booking, membership and loyalty software for salons, beauty clinics and gyms.",
      ar: "نظام حجوزات واشتراكات وولاء عملاء للصالونات وعيادات التجميل والجيمات.",
    },
    Points: [
      { en: "Online booking by staff and service", ar: "حجز أونلاين حسب الموظف والخدمة" },
      { en: "Membership and package management", ar: "إدارة الاشتراكات والباقات" },
      { en: "Automatic appointment reminders", ar: "تذكيرات تلقائية بالمواعيد" },
    ],
  },
  {
    Slug: "manufacturing",
    Icon: "Factory",
    Title: { en: "Construction Companies and Factories", ar: "شركات المقاولات والمصانع" },
    Content: {
      en: "Software for contractors and factories that follows projects, inventory and production from the site or the factory floor.",
      ar: "نظام لشركات المقاولات والمصانع يتابع المشاريع والمخزون والإنتاج من الموقع أو من أرض المصنع.",
    },
    Points: [
      { en: "Project progress logging and site reports", ar: "تسجيل تقدم المشاريع وتقارير المواقع" },
      { en: "Materials, inventory and procurement tracking", ar: "متابعة الخامات والمخزون والمشتريات" },
      { en: "Production planning and quality check screens", ar: "شاشات لتخطيط الإنتاج وتسجيل فحص الجودة" },
    ],
  },
  {
    Slug: "startups",
    Icon: "Rocket",
    Title: { en: "Startups", ar: "الشركات الناشئة" },
    Content: {
      en: "We build your product from idea to a first version customers can pay for, usually within 4 to 8 weeks.",
      ar: "نبرمج منتجك من الفكرة إلى أول نسخة يدفع العملاء مقابلها، غالبًا خلال 4 إلى 8 أسابيع.",
    },
    Points: [
      { en: "MVP focused on one core workflow", ar: "نسخة أولى تركز على سير عمل أساسي واحد" },
      { en: "Built to scale after traction", ar: "مبنية لتتوسع بعد إثبات الطلب" },
      { en: "Code you own, ready for investors", ar: "كود ملكك وجاهز أمام المستثمرين" },
    ],
    Link: { Kind: "service", Slug: "saas" },
  },
  {
    Slug: "government",
    Icon: "Landmark",
    Title: { en: "Government and Nonprofits", ar: "الجهات الحكومية وغير الربحية" },
    Content: {
      en: "We build service portals and donation platforms that are accessible, secure and easy to use.",
      ar: "نبني بوابات خدمات ومنصات تبرعات سهلة الاستخدام وآمنة ومتاحة للجميع.",
    },
    Points: [
      { en: "Online requests and status tracking", ar: "طلبات إلكترونية ومتابعة حالتها" },
      { en: "Online donation collection and campaign pages", ar: "تحصيل التبرعات أونلاين وصفحات للحملات" },
      { en: "Accessibility and data protection", ar: "إتاحة للجميع وحماية للبيانات" },
    ],
  },
  {
    Slug: "legal",
    Icon: "Scale",
    Title: { en: "Law Firms", ar: "مكاتب المحاماة" },
    Content: {
      en: "Practice management software that organizes a law firm's cases, deadlines and contracts, with documents kept private and searchable.",
      ar: "نظام إدارة لمكتب المحاماة ينظم القضايا والمواعيد والعقود، مع مستندات محمية وسهلة البحث.",
    },
    Points: [
      { en: "Case and hearing tracking", ar: "متابعة القضايا والجلسات داخل النظام" },
      { en: "Contract and form template library", ar: "مكتبة قوالب للعقود والنماذج" },
      { en: "Client portal and invoice generation", ar: "بوابة للموكلين وإصدار للفواتير" },
    ],
  },
  {
    Slug: "ai",
    Icon: "Brain",
    Title: { en: "AI for Any Business", ar: "الذكاء الاصطناعي لأي نشاط" },
    Content: {
      en: "Whatever your sector, we build AI assistants that answer customers, read documents and automate busywork.",
      ar: "أيًا كان قطاعك، نبني لك مساعدات ذكاء اصطناعي ترد على العملاء وتقرأ المستندات وتؤتمت المهام المتكررة.",
    },
    Points: [
      { en: "Assistants on your own data", ar: "مساعدات تعمل على بياناتك" },
      { en: "Document and voice processing", ar: "معالجة المستندات والصوت" },
      { en: "Workflow automation", ar: "أتمتة سير العمل" },
    ],
    Link: { Kind: "service", Slug: "ai" },
  },
];
