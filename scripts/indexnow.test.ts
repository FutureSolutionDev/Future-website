import { describe, expect, test } from "bun:test";
import fs from "node:fs";
import { ChangedUrls, KEY } from "./indexnow.mjs";

const Sitemap = (Entries: [string, string][]) =>
  `<urlset>${Entries.map(([Loc, LastMod]) => `<url>\n<loc>${Loc}</loc>\n<lastmod>${LastMod}</lastmod>\n</url>`).join("")}</urlset>`;

describe("IndexNow", () => {
  test("returns only new URLs and URLs whose lastmod changed", () => {
    const Old = Sitemap([["https://x.test/a", "2026-01-01"], ["https://x.test/b", "2026-01-01"], ["https://x.test/gone", "2026-01-01"]]);
    const New = Sitemap([["https://x.test/a", "2026-01-01"], ["https://x.test/b", "2026-02-01"], ["https://x.test/c", "2026-02-01"]]);
    expect(ChangedUrls(Old, New)).toEqual(["https://x.test/b", "https://x.test/c"]);
  });

  test("submits everything when the live sitemap could not be read", () => {
    expect(ChangedUrls("", Sitemap([["https://x.test/a", "2026-01-01"]]))).toEqual(["https://x.test/a"]);
  });

  test("the key file served to search engines holds the key", () => {
    expect(fs.readFileSync(`public/${KEY}.txt`, "utf8")).toBe(KEY);
  });
});
