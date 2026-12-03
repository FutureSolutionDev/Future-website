import { describe, expect, test } from "bun:test";
import { evaluate } from "@mdx-js/mdx";
import { createElement } from "react";
import * as MdxRuntime from "react/jsx-runtime";
import { renderToStaticMarkup } from "react-dom/server";
import { SERVICES } from "@/Data/Services/Index";
import { FindMember } from "@/Data/Team";
import { GetArticle, GetArticleSlugs } from "./Blog";
import { ArticleSchema, ServiceSchema } from "./Schema";
import { LANGS } from "./Seo";

type TTable = { caption: string; columns: string[]; rows: string[][] };

const Articles = GetArticleSlugs().flatMap((Slug) => LANGS.flatMap((Language) => GetArticle(Slug, Language) ?? []));

describe("Article author", () => {
  test("every published article is signed by a team member", () => {
    const Unsigned = Articles.filter((Article) => !FindMember(Article.Meta.author)).map((Article) => `${Article.Meta.slug}.${Article.Meta.lang}`);
    expect(Unsigned).toEqual([]);
  });

  test("a team member becomes a Person in the article language, anyone else the organization", () => {
    const { Meta } = Articles.find((Article) => Article.Meta.lang === "ar")!;
    expect(ArticleSchema(Meta, "/og.png").author).toMatchObject({ "@type": "Person", name: FindMember(Meta.author)!.Name.ar });
    expect(ArticleSchema({ ...Meta, author: "Guest Writer" }, "/og.png").author).toEqual({ "@type": "Organization", name: "Guest Writer" });
  });
});

describe("Service offers", () => {
  test("priced services expose one EGP offer per tier and unpriced services none", () => {
    for (const Service of SERVICES) {
      const Offers = (ServiceSchema(Service, "en") as { offers?: { priceSpecification: { minPrice: number; maxPrice?: number } }[] }).offers;
      if (!Service.Pricing) {
        expect(Offers).toBeUndefined();
        continue;
      }
      expect(Offers).toHaveLength(Service.Pricing.Tiers.length);
      for (const Tier of Service.Pricing.Tiers) {
        expect(Tier.Range.en).toContain(`${Tier.Min / 1000}K`);
        if (Tier.Max) expect(Tier.Range.en).toContain(`${Tier.Max / 1000}K`);
      }
      for (const Offer of Offers!) {
        const { minPrice, maxPrice } = Offer.priceSpecification;
        expect(minPrice).toBeGreaterThan(0);
        if (maxPrice !== undefined) expect(maxPrice).toBeGreaterThan(minPrice);
      }
    }
  });
});

describe("Article tables", () => {
  test("every table has a caption, full rows and unique row headers", async () => {
    let Count = 0;
    for (const Article of Articles) {
      const Tables: TTable[] = [];
      const Collect = (Props: TTable) => {
        Tables.push(Props);
        return null;
      };
      const Skip = () => null;
      const { default: Content } = await evaluate(Article.Body, MdxRuntime);
      renderToStaticMarkup(createElement(Content, { components: { Table: Collect, Stats: Skip, Features: Skip, Highlights: Skip, Steps: Skip, Tech: Skip, PriceNote: Skip } }));
      for (const Table of Tables) {
        const Name = `${Article.Meta.slug}.${Article.Meta.lang}`;
        expect(Table.caption, Name).toBeTruthy();
        expect(Table.rows.every((Row) => Row.length === Table.columns.length), Name).toBe(true);
        expect(new Set(Table.rows.map((Row) => Row[0])).size, Name).toBe(Table.rows.length);
      }
      Count += Tables.length;
    }
    expect(Count).toBeGreaterThan(0);
  });
});
