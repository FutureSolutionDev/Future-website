import { describe, expect, test } from "bun:test";
import { ExtractFaqs, GetArticle, GetArticleSlugs } from "./Blog";

const BODY = `Intro.

## Pricing

### Not a question

Text.

## Frequently asked questions

### Can I pay in **stages**?

Yes. See [the cost guide](/en/blog/cost) for details.
Second line.

<Highlights items={["x"]} />

### Empty one

## After

### Outside

No.
`;

describe("ExtractFaqs", () => {
  test("reads questions and plain-text answers from the FAQ section only", () => {
    expect(ExtractFaqs(BODY)).toEqual([
      { Question: "Can I pay in stages?", Answer: "Yes. See the cost guide for details. Second line." },
    ]);
  });

  test("adds the price note to an answer that carries the tag", () => {
    expect(ExtractFaqs("## FAQ\n\n### Cost?\n\nFrom EGP 50,000.\n\n<PriceNote />\n", "Updated 2026.")).toEqual([
      { Question: "Cost?", Answer: "From EGP 50,000. Updated 2026." },
    ]);
  });

  test("matches the Arabic heading", () => {
    expect(ExtractFaqs("## الأسئلة الشائعة\n\n### سؤال؟\n\nإجابة.\n")).toEqual([{ Question: "سؤال؟", Answer: "إجابة." }]);
  });

  test("returns nothing when the article has no FAQ section", () => {
    expect(ExtractFaqs("## الأسئلة الثمانية التي يجب أن تسألها\n\n### سؤال؟\n\nإجابة.\n")).toEqual([]);
  });

  test("finds a FAQ section in every published article", () => {
    const Missing = GetArticleSlugs().flatMap((Slug) =>
      (["en", "ar"] as const).filter((Language) => ExtractFaqs(GetArticle(Slug, Language)?.Body ?? "").length === 0).map((Language) => `${Slug}.${Language}`),
    );
    expect(Missing).toEqual([]);
  });
});
