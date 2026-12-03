import { describe, expect, test } from "bun:test";
import { evaluate } from "@mdx-js/mdx";
import { createElement } from "react";
import * as MdxRuntime from "react/jsx-runtime";
import { renderToStaticMarkup } from "react-dom/server";
import { ArticleMdxComponents } from "./MdxComponents";

describe("Article links", () => {
  test("external links open in a new tab and internal links stay in place", async () => {
    const { default: Content } = await evaluate("[Source](https://example.com/page) and [guide](/en/blog/guide)", MdxRuntime);
    const Html = renderToStaticMarkup(createElement(Content, { components: ArticleMdxComponents([]) }));
    expect(Html).toContain('<a href="https://example.com/page" target="_blank" rel="noopener noreferrer">Source</a>');
    expect(Html).toContain('<a href="/en/blog/guide">guide</a>');
  });
});
