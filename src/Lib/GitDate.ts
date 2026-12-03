import { execFileSync } from "node:child_process";

export const BUILD_DATE = new Date().toISOString().split("T")[0];

export function GitDate(...Paths: string[]): string {
  try {
    const Output = execFileSync("git", ["log", "-1", "--format=%cs", "--", ...Paths], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(Output) ? Output : BUILD_DATE;
  } catch {
    return BUILD_DATE;
  }
}
