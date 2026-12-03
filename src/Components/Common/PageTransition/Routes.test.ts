import { describe, expect, test } from "bun:test";
import { LabelFor, ShouldMorph } from "./Routes";

describe("ShouldMorph", () => {
  test("morphs into a project page and back to the list or home", () => {
    expect(ShouldMorph("/ar/portfolio", "/ar/portfolio/master-v")).toBe(true);
    expect(ShouldMorph("/en", "/en/portfolio/master-v")).toBe(true);
    expect(ShouldMorph("/ar/portfolio/master-v", "/ar/portfolio")).toBe(true);
    expect(ShouldMorph("/ar/portfolio/master-v", "/ar")).toBe(true);
  });

  test("uses the curtain everywhere else", () => {
    expect(ShouldMorph("/ar", "/ar/services")).toBe(false);
    expect(ShouldMorph("/ar/portfolio/master-v", "/ar/contact")).toBe(false);
    expect(ShouldMorph("/ar/portfolio", "/ar/products/nova-crm")).toBe(false);
  });
});

describe("LabelFor", () => {
  const Labels = { "": "الرئيسية", "/services": "الخدمات", "/services/web": "تطوير المواقع", "/blog": "المدونة" };

  test("matches the exact path, then the closest parent, then the fallback", () => {
    expect(LabelFor("/ar", Labels, "Future")).toBe("الرئيسية");
    expect(LabelFor("/ar/services/web", Labels, "Future")).toBe("تطوير المواقع");
    expect(LabelFor("/ar/blog/some-article", Labels, "Future")).toBe("المدونة");
    expect(LabelFor("/ar/unknown", Labels, "Future")).toBe("الرئيسية");
  });
});
