import { ALL_FAQS, AnswerText } from "@/Data/Faqs";
import { FEATURED_INDUSTRY, INDUSTRIES } from "@/Data/Industries";
import { PRICE_NOTE } from "@/Data/Pricing";
import { PRODUCTS } from "@/Data/Products";
import { PROJECTS } from "@/Data/Projects";
import { SERVICES, TECH_EXPERTISE, type TService } from "@/Data/Services/Index";
import { GetAllArticleMetas } from "@/Lib/Blog";
import { SITE_NAME, SITE_URL, SeoCopy } from "@/Lib/Seo";
import { CONTACT } from "@/Lib/Site";

export const dynamic = "force-static";

function Pricing(Service: TService): string {
  if (!Service.Pricing) return "";
  return ` Guide prices: ${Service.Pricing.Tiers.map((Tier) => `${Tier.Title.en} ${Tier.Range.en} (${Tier.Duration.en})`).join("; ")}.`;
}

function Section(Title: string, Lines: string[]): string {
  return [`## ${Title}`, "", ...Lines, ""].join("\n");
}

export function GET() {
  const Body = [
    `# ${SITE_NAME}`,
    "",
    `> ${SeoCopy("en").SiteDescription}`,
    "",
    "Future Solutions Dev is a software company in Cairo, Egypt, founded in 2022. It builds websites, mobile apps and SaaS platforms for businesses across the Arab world and worldwide, in Arabic and English. Clients own 100% of the code, receive a fixed quote before work starts and see a working link every week.",
    "",
    `Contact: ${CONTACT.Email} · +${CONTACT.Phone} · ${CONTACT.WhatsApp}`,
    "",
    `Core technologies: ${TECH_EXPERTISE.join(", ")}.`,
    "",
    Section("Company", [
      `- [About](${SITE_URL}/en/about): the founders, how the team works and what every project guarantees`,
      `- [Contact](${SITE_URL}/en/contact): email, phone, WhatsApp and a contact form`,
      `- [Services](${SITE_URL}/en/services): all six services`,
      `- [Our work](${SITE_URL}/en/portfolio): client projects and our own products`,
      `- [Blog](${SITE_URL}/en/blog): cost guides and decision guides`,
    ]),
    Section(
      "Services",
      [
        ...SERVICES.map((Service) => `- [${Service.Title.en}](${SITE_URL}/en/services/${Service.Id}): ${Service.MetaDescription.en}${Pricing(Service)}`),
        "",
        PRICE_NOTE.en,
      ],
    ),
    Section(
      "Industries we build software for",
      [FEATURED_INDUSTRY, ...INDUSTRIES].map((Industry) => `- [${Industry.Title.en}](${SITE_URL}/en/solutions#${Industry.Slug}): ${Industry.Content.en}`),
    ),
    Section(
      "Client projects",
      PROJECTS.map(
        (Project) =>
          `- [${Project.Title}](${SITE_URL}/en/portfolio/${Project.Slug}): ${Project.Category.en}. ${Project.Result?.en ?? Project.Summary.en}`,
      ),
    ),
    Section(
      "Products",
      PRODUCTS.map(
        (Product) =>
          `- [${Product.Name}${Product.NameAr ? ` (${Product.NameAr})` : ""}](${SITE_URL}/en/products/${Product.Slug}): ${Product.Status.replace("-", " ")}. ${Product.Tagline.en}`,
      ),
    ),
    Section(
      "Frequently asked questions",
      ALL_FAQS.map((Faq) => `- [${Faq.Question.en}](${SITE_URL}/en/faq#q-${Faq.Id}): ${AnswerText(Faq.Answer.en)}`),
    ),
    Section(
      "Articles",
      GetAllArticleMetas("en").map((Meta) => `- [${Meta.title}](${SITE_URL}/en/blog/${Meta.slug}): ${Meta.excerpt}`),
    ),
    Section("Arabic version", [
      `- [الرئيسية](${SITE_URL}/ar): ${SeoCopy("ar").SiteDescription}`,
      `- [أعمالنا](${SITE_URL}/ar/portfolio): مشاريع العملاء ومنتجاتنا`,
      `- [الأسئلة الشائعة](${SITE_URL}/ar/faq): التكلفة والمدة والملكية والدفع`,
      ...SERVICES.map((Service) => `- [${Service.Title.ar}](${SITE_URL}/ar/services/${Service.Id}): ${Service.MetaDescription.ar}`),
      ...GetAllArticleMetas("ar").map((Meta) => `- [${Meta.title}](${SITE_URL}/ar/blog/${Meta.slug}): ${Meta.excerpt}`),
    ]),
  ].join("\n");

  return new Response(Body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
