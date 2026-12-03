import { SITE_NAME, SITE_URL, SeoCopy, PathFor, type Lang } from "@/Lib/Seo";
import { CONTACT } from "@/Lib/Site";
import { SERVICES, ServiceStack, TECH_EXPERTISE, type TService } from "@/Data/Services/Index";
import { FindMember, TEAM, type TTeamMember } from "@/Data/Team";
import { AnswerText, type TFaq } from "@/Data/Faqs";
import type { TProject, TProjectApp } from "@/Data/Projects";
import { ProductName, type TProduct } from "@/Data/Products";
import type { TArticleMeta } from "@/Lib/Blog";

export type TCrumb = { Name: string; Path: string };

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

function Absolute(Path: string): string {
  return Path.startsWith("http") ? Path : `${SITE_URL}${Path}`;
}

function PersonId(Member: TTeamMember): string {
  return `${SITE_URL}/#${Member.PhotoSlug}`;
}

function PersonNode(Member: TTeamMember, Language: Lang) {
  return {
    "@type": "Person",
    "@id": PersonId(Member),
    name: Member.Name[Language],
    jobTitle: Member.Role[Language],
    description: Member.Bio?.[Language],
    url: Absolute(`${PathFor(Language, "/about")}#team`),
    worksFor: { "@id": ORGANIZATION_ID },
    sameAs: (Member.Links ?? []).filter((Link) => Link.key !== "whatsapp" && Link.url.startsWith("http")).map((Link) => Link.url),
  };
}

export function OrganizationSchema(Language: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: "Future Solutions",
    url: SITE_URL,
    logo: Absolute("/favico/logo.webp"),
    description: SeoCopy(Language).SiteDescription,
    foundingDate: "2022",
    email: CONTACT.Email,
    telephone: `+${CONTACT.Phone}`,
    address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
    areaServed: ["EG", "SA", "AE", "KW", "QA", "BH", "OM", "JO", "Worldwide"],
    knowsLanguage: ["ar", "en"],
    knowsAbout: [...SERVICES.map((Service) => Service.Title.en), ...TECH_EXPERTISE],
    sameAs: [CONTACT.Facebook, CONTACT.LinkedIn],
    founder: TEAM.map((Member) => ({ "@type": "Person", "@id": PersonId(Member), name: Member.Name.en, jobTitle: Member.Role.en })),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: CONTACT.Email,
      telephone: `+${CONTACT.Phone}`,
      availableLanguage: ["Arabic", "English"],
    },
  };
}

export function WebSiteSchema(Language: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: Language,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function BreadcrumbSchema(Items: TCrumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: Items.map((Item, Index) => ({
      "@type": "ListItem",
      position: Index + 1,
      name: Item.Name,
      item: Absolute(Item.Path),
    })),
  };
}

export function ServicesSchema(Language: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: SERVICES.map((Service, Index) => ({
      "@type": "ListItem",
      position: Index + 1,
      item: {
        "@type": "Service",
        name: Service.Title[Language],
        description: Service.Description[Language],
        serviceType: Service.Title.en,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: "Worldwide",
        url: Absolute(PathFor(Language, `/services/${Service.Id}`)),
      },
    })),
  };
}

export function ServiceSchema(Service: TService, Language: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: Service.Title[Language],
    description: Service.MetaDescription[Language],
    serviceType: Service.Title.en,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: "Worldwide",
    url: Absolute(PathFor(Language, `/services/${Service.Id}`)),
    keywords: ServiceStack(Service).join(", "),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: Service.Title[Language],
      itemListElement: Service.SubServices.map((Sub) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: Sub.Title[Language], description: Sub.Text[Language] },
      })),
    },
    ...(Service.Pricing
      ? {
          offers: Service.Pricing.Tiers.map((Tier) => ({
            "@type": "Offer",
            name: Tier.Title[Language],
            description: Tier.Text[Language],
            priceCurrency: "EGP",
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "EGP",
              minPrice: Tier.Min,
              ...(Tier.Max ? { maxPrice: Tier.Max } : {}),
            },
          })),
        }
      : {}),
  };
}

export function QuestionsSchema(Items: { Question: string; Answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: Items.map((Item) => ({
      "@type": "Question",
      name: Item.Question,
      acceptedAnswer: { "@type": "Answer", text: Item.Answer },
    })),
  };
}

export function FaqSchema(Faqs: TFaq[], Language: Lang) {
  return QuestionsSchema(Faqs.map((Faq) => ({ Question: Faq.Question[Language], Answer: AnswerText(Faq.Answer[Language]) })));
}

export function ArticleSchema(Meta: TArticleMeta, Image: string) {
  const Url = Absolute(PathFor(Meta.lang, `/blog/${Meta.slug}`));
  const Author = FindMember(Meta.author);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: Meta.title,
    description: Meta.excerpt,
    datePublished: Meta.publishedAt,
    dateModified: Meta.updatedAt ?? Meta.publishedAt,
    inLanguage: Meta.lang,
    articleSection: Meta.category,
    image: Absolute(Image),
    author: Author ? PersonNode(Author, Meta.lang) : { "@type": "Organization", "@id": ORGANIZATION_ID, name: Meta.author },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: Url,
    url: Url,
  };
}

export function MobileAppSchema(App: TProjectApp, Language: Lang) {
  const Android = App.Stores.find((Item) => Item.Store === "googleplay" && Item.Url);
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: App.Name,
    description: App.Summary[Language],
    operatingSystem: App.Stores.filter((Item) => Item.Url).map((Item) => (Item.Store === "googleplay" ? "Android" : "iOS")).join(", "),
    applicationCategory: "LifestyleApplication",
    image: Absolute(`${App.Folder}/icon.webp`),
    screenshot: App.Screens.map((Screen) => Absolute(`${App.Folder}/${Screen.File}`)),
    ...(Android ? { installUrl: Android.Url, downloadUrl: Android.Url } : {}),
    offers: { "@type": "Offer", price: "0", priceCurrency: "EGP" },
    author: { "@id": ORGANIZATION_ID },
  };
}

export function ProjectSchema(Project: TProject, Language: Lang, Images: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: Project.Title,
    genre: Project.Category[Language],
    description: Project.Description[Language],
    inLanguage: Language,
    url: Absolute(PathFor(Language, `/portfolio/${Project.Slug}`)),
    image: Images.map(Absolute),
    creator: { "@id": ORGANIZATION_ID },
    keywords: Project.Tech.join(", "),
    ...(Project.Links[0] ? { sameAs: Project.Links[0].url } : {}),
  };
}

export function ProductSchema(Product: TProduct, Language: Lang, Images: string[]) {
  const LiveUrl = Product.Links?.find((Link) => Link.key === "website")?.url;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: ProductName(Product, Language),
    ...(Product.NameAr ? { alternateName: Language === "ar" ? Product.Name : Product.NameAr } : {}),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: Product.Description[Language],
    url: Absolute(PathFor(Language, `/products/${Product.Slug}`)),
    image: Images.map(Absolute),
    author: { "@id": ORGANIZATION_ID },
    ...(LiveUrl ? { installUrl: LiveUrl } : {}),
    ...(Product.Status === "open-source" || Product.Status === "beta" ? { isAccessibleForFree: true } : {}),
    ...(Product.Status === "open-source"
      ? { offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, operatingSystem: "Windows, macOS, Linux" }
      : {}),
    ...(Product.License ? { license: Product.License.Url } : {}),
  };
}

export function TeamSchema(Language: Lang) {
  return TEAM.map((Member) => ({ "@context": "https://schema.org", ...PersonNode(Member, Language) }));
}
