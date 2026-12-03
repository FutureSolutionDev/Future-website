import type { Lang } from "@/Lib/Seo";

export function FormatDate(Language: Lang, IsoDate: string): string {
  return new Intl.DateTimeFormat(Language === "ar" ? "ar-EG-u-nu-latn" : "en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(IsoDate));
}
