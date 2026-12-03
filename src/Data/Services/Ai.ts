import type { TService } from "./Types";

export const AI_SERVICE: TService = {
  Id: "ai",
  Icon: "Brain",
  Title: { en: "AI Solutions", ar: "حلول الذكاء الاصطناعي" },
  Description: {
    en: "Automate the busywork and unlock the insights hiding in your data.",
    ar: "أتمتة المهام المتكررة واستخراج الرؤى المخفية في بياناتك.",
  },
  MetaTitle: { en: "AI Solutions for Business: Assistants and Automation", ar: "حلول ذكاء اصطناعي للشركات: مساعدات وأتمتة" },
  MetaDescription: {
    en: "AI assistants on your own data, document and voice processing and workflow automation with Claude, GPT, Gemini and open models.",
    ar: "مساعدات ذكية تعمل على بياناتك، ومعالجة المستندات والصوت، وأتمتة سير العمل بـ Claude وGPT وGemini والنماذج المفتوحة.",
  },
  Intro: {
    en: "We add AI where it saves time or money: assistants that answer from your own data, document and voice processing, and automations, each on the model that fits the task and the budget.",
    ar: "نضيف الذكاء الاصطناعي حيث يوفر وقتًا أو مالًا: مساعدات تجيب من بياناتك، ومعالجة المستندات والصوت، وأتمتة المهام، وكل ذلك على النموذج الذي يناسب المهمة والميزانية.",
  },
  Features: [
    { en: "Automate repetitive work", ar: "أتمتة المهام المتكررة" },
    { en: "Smart search and recommendations", ar: "بحث وتوصيات ذكية" },
    { en: "An assistant that serves your customers", ar: "مساعد ذكي يخدم عملاءك" },
    { en: "Decisions backed by your data", ar: "قرارات مبنية على بياناتك" },
  ],
  SubServices: [
    {
      Title: { en: "Assistants on your data", ar: "مساعدات على بياناتك" },
      Text: {
        en: "An assistant on your site or WhatsApp that answers from your documents and catalog, with sources.",
        ar: "مساعد على موقعك أو واتساب يجيب من مستنداتك وكتالوجك، ويذكر مصدر الإجابة.",
      },
    },
    {
      Title: { en: "Sales and lead qualification", ar: "المبيعات وتأهيل العملاء" },
      Text: {
        en: "An agent that understands requests, recommends options and hands your team a scored lead.",
        ar: "مساعد يفهم الطلب ويرشح الخيارات المناسبة، ويسلّم فريقك عميلًا مُقيّمًا.",
      },
    },
    {
      Title: { en: "Document and data extraction", ar: "استخراج البيانات من المستندات" },
      Text: {
        en: "Invoices, contracts and forms turned into structured data in your system.",
        ar: "الفواتير والعقود والنماذج تتحول إلى بيانات منظمة داخل نظامك.",
      },
    },
    {
      Title: { en: "Voice and transcription", ar: "الصوت والتفريغ النصي" },
      Text: {
        en: "Calls and meetings transcribed and summarized in Arabic and English with Whisper.",
        ar: "تفريغ المكالمات والاجتماعات وتلخيصها بالعربية والإنجليزية باستخدام Whisper.",
      },
    },
    {
      Title: { en: "Workflow automation", ar: "أتمتة سير العمل" },
      Text: {
        en: "Repetitive steps between your tools handled automatically, with a person approving what matters.",
        ar: "خطوات متكررة بين أدواتك تُنفَّذ تلقائيًا، مع موافقة بشرية على ما يهم.",
      },
    },
    {
      Title: { en: "AI security testing", ar: "اختبار الأمان بالذكاء الاصطناعي" },
      Text: {
        en: "A team of AI specialists that tests your site the way an attacker would.",
        ar: "فريق من متخصصي الذكاء الاصطناعي يختبر موقعك كما يفعل المهاجم.",
      },
    },
  ],
  StackGroups: [
    { Label: { en: "Models", ar: "النماذج" }, Tools: ["Claude", "GPT", "Gemini", "Kimi", "GLM", "Llama", "Mistral"] },
    { Label: { en: "Retrieval and speech", ar: "الاسترجاع والصوت" }, Tools: ["pgvector", "LangChain", "Whisper"] },
    { Label: { en: "Services", ar: "الخدمات" }, Tools: ["Python", "FastAPI", "Node.js"] },
  ],
  Deliverables: [
    { en: "An accuracy test on your real data before launch", ar: "اختبار دقة على بياناتك الحقيقية قبل الإطلاق" },
    { en: "Usage and cost tracking per model", ar: "متابعة الاستخدام والتكلفة لكل نموذج" },
  ],
  Proof: {
    Kind: "product",
    Slug: "bunxray",
    Note: {
      en: "Our AI security product: specialists that plan, attack and verify findings on real sites.",
      ar: "منتجنا للأمان بالذكاء الاصطناعي: متخصصون يخططون ويختبرون ويتحققون من النتائج على مواقع حقيقية.",
    },
  },
  Faqs: [
    {
      Question: { en: "Which AI model is best for my business: Claude, GPT, Gemini or an open model?", ar: "أي نموذج ذكاء اصطناعي أنسب لشركتي: Claude أم GPT أم Gemini أم نموذج مفتوح؟" },
      Answer: {
        en: "The one that fits the task and budget. We test several, and can run open models on your own server when data must stay in-house.",
        ar: "الذي يناسب المهمة والميزانية. نختبر أكثر من نموذج، ويمكننا تشغيل نماذج مفتوحة على خادمك إذا كان يجب أن تبقى البيانات داخليًا.",
      },
    },
    {
      Question: { en: "Will my company data be used to train AI models?", ar: "هل تُستخدم بيانات شركتي في تدريب نماذج الذكاء الاصطناعي؟" },
      Answer: {
        en: "No. We use API terms that exclude training, or open models hosted privately for you.",
        ar: "لا. نستخدم واجهات لا تدرّب على بياناتك، أو نماذج مفتوحة مستضافة لك بشكل خاص.",
      },
    },
    {
      Question: { en: "What happens if the AI assistant gives a wrong answer?", ar: "ماذا لو أعطى المساعد الذكي إجابة خاطئة؟" },
      Answer: {
        en: "We ground answers in your own content, show the source and add human review for sensitive steps.",
        ar: "نبني الإجابات على محتواك أنت، ونعرض المصدر، ونضيف مراجعة بشرية للخطوات الحساسة.",
      },
    },
    {
      Question: { en: "How do you check the accuracy of an AI assistant before launch?", ar: "كيف تتأكدون من دقة المساعد الذكي قبل الإطلاق؟" },
      Answer: {
        en: "We run an accuracy test on your real data before launch, and compare several models on the same questions before choosing one.",
        ar: "نجري اختبار دقة على بياناتك الحقيقية قبل الإطلاق، ونقارن أكثر من نموذج على الأسئلة نفسها قبل الاختيار.",
      },
    },
    {
      Question: { en: "How much does an AI solution cost to build and run?", ar: "كم تكلفة بناء حل ذكاء اصطناعي وتشغيله؟" },
      Answer: {
        en: "It depends on the task, the model and how much it is used. After a free consultation you get a fixed quote for the build, and usage and cost tracking per model shows what it costs to run.",
        ar: "تتوقف على المهمة والنموذج وحجم الاستخدام. بعد استشارة مجانية تستلم عرض سعر ثابتًا للبناء، ومتابعة الاستخدام والتكلفة لكل نموذج توضح لك تكلفة التشغيل.",
      },
    },
  ],
  Steps: [
    {
      Title: { en: "Free consultation", ar: "استشارة مجانية" },
      Text: {
        en: "We look for the task where AI saves real time or money, and tell you honestly where it is not worth it.",
        ar: "نبحث عن المهمة التي يوفر فيها الذكاء الاصطناعي وقتًا أو مالًا فعلًا، ونخبرك بصراحة أين لا يستحق.",
      },
    },
    {
      Title: { en: "Model choice and accuracy test", ar: "اختيار النموذج واختبار الدقة" },
      Text: {
        en: "We test several models on your real data and choose the one that fits the task and the budget.",
        ar: "نختبر أكثر من نموذج على بياناتك الحقيقية ونختار ما يناسب المهمة والميزانية.",
      },
    },
    {
      Title: { en: "Build with sources and review", ar: "بناء بمصادر ومراجعة" },
      Text: {
        en: "Answers are grounded in your own content and show their source, and sensitive steps get a human review.",
        ar: "نبني الإجابات على محتواك ونعرض مصدرها، ونضيف مراجعة بشرية للخطوات الحساسة.",
      },
    },
    {
      Title: { en: "Launch and cost tracking", ar: "الإطلاق ومتابعة التكلفة" },
      Text: {
        en: "After launch you see usage and cost per model, and we adjust as real usage grows.",
        ar: "بعد الإطلاق ترى الاستخدام والتكلفة لكل نموذج، ونعدّل مع نمو الاستخدام الفعلي.",
      },
    },
  ],
  Guides: ["ai-for-website-and-app"],
};
