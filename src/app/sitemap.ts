import type { MetadataRoute } from "next";
import { GetAllArticleMetas } from "@/Lib/Blog";
import { PRODUCTS } from "@/Data/Products";
import { PROJECTS } from "@/Data/Projects";
import { SERVICES } from "@/Data/Services/Index";
import { DEFAULT_LANG, LANGS, SITE_URL } from "@/Lib/Seo";
import { GitDate } from "@/Lib/GitDate";

export const dynamic = "force-static";

const APP = "src/app/[lang]";
const COPY = "src/I18n/Pages";

const STATIC_PATHS: { Path: string; Priority: number; Sources: string[] }[] = [
  { Path: "", Priority: 1, Sources: [`${APP}/page.tsx`, "src/Components/Public/Home", "src/Data/Projects.ts"] },
  { Path: "/services", Priority: 0.9, Sources: [`${APP}/services/page.tsx`, "src/Data/Services"] },
  { Path: "/portfolio", Priority: 0.9, Sources: [`${APP}/portfolio/page.tsx`, "src/Data/Projects.ts", "src/Data/Products.ts"] },
  { Path: "/solutions", Priority: 0.8, Sources: [`${APP}/solutions`, "src/Data/Industries.ts"] },
  { Path: "/faq", Priority: 0.8, Sources: [`${APP}/faq`, "src/Data/Faqs.ts"] },
  { Path: "/blog", Priority: 0.8, Sources: [`${APP}/blog/page.tsx`, "content/blog"] },
  { Path: "/about", Priority: 0.7, Sources: [`${APP}/about`, "src/Data/Team.ts", "src/Data/Company.ts"] },
  { Path: "/contact", Priority: 0.7, Sources: [`${APP}/contact`] },
];

const ServiceFile = (Id: string) => `src/Data/Services/${Id.charAt(0).toUpperCase()}${Id.slice(1)}.ts`;

function Alternates(Path: string) {
  return {
    languages: {
      ...Object.fromEntries(LANGS.map((Language) => [Language, `${SITE_URL}/${Language}${Path}`])),
      "x-default": `${SITE_URL}/${DEFAULT_LANG}${Path}`,
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const Entry = (Path: string, Priority: number, LastModified: string) =>
    LANGS.map((Language) => ({
      url: `${SITE_URL}/${Language}${Path}`,
      lastModified: LastModified,
      priority: Priority,
      alternates: Alternates(Path),
    }));

  return [
    ...STATIC_PATHS.flatMap((Item) => Entry(Item.Path, Item.Priority, GitDate(...Item.Sources, COPY))),
    ...SERVICES.flatMap((Service) =>
      Entry(`/services/${Service.Id}`, 0.85, GitDate(`${APP}/services/[id]`, ServiceFile(Service.Id))),
    ),
    ...PROJECTS.flatMap((Project) =>
      Entry(`/portfolio/${Project.Slug}`, 0.8, GitDate(`${APP}/portfolio/[slug]`, "src/Data/Projects.ts", `public${Project.ImagesFolder}`)),
    ),
    ...PRODUCTS.flatMap((Product) =>
      Entry(
        `/products/${Product.Slug}`,
        0.7,
        GitDate(`${APP}/products/[slug]`, "src/Data/Products.ts", ...(Product.ImagesFolder ? [`public${Product.ImagesFolder}`] : [])),
      ),
    ),
    ...GetAllArticleMetas("en").flatMap((Meta) =>
      Entry(`/blog/${Meta.slug}`, 0.7, GitDate(`content/blog/${Meta.slug}.en.mdx`, `content/blog/${Meta.slug}.ar.mdx`)),
    ),
  ];
}
