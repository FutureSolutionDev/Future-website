import { describe, expect, test } from "bun:test";
import { BUILD_DATE, GitDate } from "./GitDate";

describe("GitDate", () => {
  test("returns the last commit date of a tracked file", () => {
    expect(GitDate("package.json")).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  test("falls back to the build date for an untracked path", () => {
    expect(GitDate("no/such/file.ts")).toBe(BUILD_DATE);
  });
});
